<template>
    <div
        :class="
            cn(
                'rat-scroll-area relative min-h-0 min-w-0 overflow-hidden box-border [&_*]:box-border font-sans',
                '[&:is([data-scrolling],[data-dragging],:has(:focus-visible))_>_.rat-scroll-track]:opacity-100',
                '[&:is([data-scrolling],[data-dragging],:has(:focus-visible))_>_.rat-scroll-track]:pointer-events-auto',
                '[&:hover_>_.rat-scroll-track]:opacity-100 [&:hover_>_.rat-scroll-track]:pointer-events-auto',
                $props.class,
            )
        "
        :data-shadows="shadows || undefined"
        :data-dragging="dragging || undefined"
        :data-scrolling="scrolling || undefined"
        :data-scroll-up="metrics.top > 1 || undefined"
        :data-scroll-down="metrics.scrollHeight - metrics.height - metrics.top > 1 || undefined">
        <div
            :id="id"
            ref="viewport"
            role="region"
            :aria-label="label"
            :tabindex="tabindex"
            :class="
                cn(
                    'rat-scroll-viewport h-full min-h-0 min-w-0 max-h-[inherit] overscroll-contain',
                    '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2',
                    'focus-visible:-outline-offset-2 focus-visible:outline-primary',
                    [
                        orientation === 'vertical'
                            ? 'overflow-x-hidden overflow-y-auto'
                            : orientation === 'horizontal'
                              ? 'overflow-x-auto overflow-y-hidden'
                              : 'overflow-auto',
                        viewportClass,
                    ],
                )
            "
            @scroll.passive="onScroll">
            <div ref="content" class="min-w-0"><slot /></div>
        </div>
        <div
            v-for="axis in axes"
            :key="axis"
            :ref="
                (node) => {
                    if (axis === 'vertical') {
                        verticalTrack = node as HTMLDivElement;
                    } else {
                        horizontalTrack = node as HTMLDivElement;
                    }
                }
            "
            role="scrollbar"
            :aria-label="`${label}: ${axis} scrollbar`"
            :aria-controls="id"
            :aria-orientation="axis"
            :aria-valuemin="0"
            :aria-valuemax="Math.round(geometry(axis).range)"
            :aria-valuenow="Math.round(geometry(axis).offset)"
            tabindex="0"
            :class="
                cn(
                    'rat-scroll-track absolute z-10 touch-none select-none rounded-full bg-transparent outline-none',
                    'focus-visible:bg-primary/15 opacity-0 pointer-events-none transition-[opacity] duration-180',
                    'motion-reduce:transition-none',
                    axis === 'vertical' ? 'top-1 right-0.5 w-2.5' : 'bottom-0.5 left-1 h-2.5',
                )
            "
            :style="
                axis === 'vertical'
                    ? { bottom: axes.includes('horizontal') ? '14px' : '4px' }
                    : { right: axes.includes('vertical') ? '14px' : '4px' }
            "
            @pointerdown="start(axis, $event)"
            @pointermove="move"
            @pointerup="stop"
            @pointercancel="stop"
            @lostpointercapture="stop"
            @keydown="navigate(axis, $event)">
            <div
                data-scroll-thumb
                aria-hidden="true"
                :class="
                    cn(
                        'absolute rounded-full bg-[var(--scroll-thumb,var(--border,#64746e))] hover:bg-primary',
                        '[[data-dragging]_&]:bg-primary [[role=scrollbar]:focus-visible_&]:bg-primary',
                        axis === 'vertical' ? 'left-0.5 w-1.5' : 'top-0.5 h-1.5',
                    )
                "
                :style="
                    axis === 'vertical'
                        ? {
                              height: `${geometry(axis).thumb}px`,
                              transform: `translateY(${geometry(axis).position}px)`,
                          }
                        : {
                              width: `${geometry(axis).thumb}px`,
                              transform: `translateX(${geometry(axis).position}px)`,
                          }
                " />
        </div>
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type ScrollAreaProps = {
    class?: HTMLAttributes['class'];
    label?: string;
    orientation?: 'vertical' | 'horizontal' | 'both';
    /** Shade the edges while more content is available above or below. */
    shadows?: boolean;
    viewportClass?: string;
    tabindex?: number;
};

export type ScrollAreaSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue';
import { cn } from '../../support/classNames';

const props = withDefaults(defineProps<ScrollAreaProps>(), {
    label: 'Scrollable content',
    orientation: 'vertical',
    viewportClass: '',
    tabindex: 0,
});
defineSlots<ScrollAreaSlots>();

const id = useId();
const viewport = ref<HTMLDivElement>();
const content = ref<HTMLDivElement>();
const verticalTrack = ref<HTMLDivElement>();
const horizontalTrack = ref<HTMLDivElement>();
const metrics = ref({ top: 0, left: 0, height: 0, width: 0, scrollHeight: 0, scrollWidth: 0 });
const dragging = ref<'vertical' | 'horizontal' | null>(null);
const scrolling = ref(false);
const axes = computed(() =>
    (['vertical', 'horizontal'] as const).filter((axis) => {
        if (props.orientation !== 'both' && props.orientation !== axis) {
            return false;
        }
        return axis === 'vertical'
            ? metrics.value.scrollHeight > metrics.value.height + 1
            : metrics.value.scrollWidth > metrics.value.width + 1;
    }),
);
let resizeObserver: ResizeObserver | undefined;
let mutationObserver: MutationObserver | undefined;
let frame = 0;
let dragStart = 0;
let scrollStart = 0;
let dragTrack: HTMLElement | undefined;
let pointerId: number | undefined;
let scrollTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Keep scrollbars visible briefly after native scrolling stops.
 */
function onScroll(): void {
    scrolling.value = true;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
        scrolling.value = false;
    }, 900);
    schedule();
}

/**
 * Measure native scrolling without replacing browser input behaviour.
 */
function measure(): void {
    const node = viewport.value;
    if (node) {
        metrics.value = {
            top: node.scrollTop,
            left: node.scrollLeft,
            height: node.clientHeight,
            width: node.clientWidth,
            scrollHeight: node.scrollHeight,
            scrollWidth: node.scrollWidth,
        };
    }
}

/**
 * Coalesce scroll and content updates into one animation frame.
 */
function schedule(): void {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(measure);
}

/**
 * Read the scroll range and thumb geometry for one axis.
 * @param axis
 * @returns The track length, thumb size, scroll range, offset and thumb position.
 */
function geometry(axis: 'vertical' | 'horizontal') {
    const vertical = axis === 'vertical';
    const track = vertical ? verticalTrack.value : horizontalTrack.value;
    const size = vertical ? metrics.value.height : metrics.value.width;
    const total = vertical ? metrics.value.scrollHeight : metrics.value.scrollWidth;
    const length = (vertical ? track?.clientHeight : track?.clientWidth) ?? size;
    const thumb = Math.min(length, Math.max(24, (length * size) / Math.max(1, total)));
    const range = Math.max(0, total - size);
    const offset = vertical ? metrics.value.top : metrics.value.left;
    return {
        length,
        thumb,
        range,
        offset,
        position: range ? (offset / range) * (length - thumb) : 0,
    };
}

/**
 * Move the viewport along one axis.
 * @param axis
 * @param value
 */
function scroll(axis: 'vertical' | 'horizontal', value: number): void {
    if (viewport.value) {
        if (axis === 'vertical') {
            viewport.value.scrollTop = value;
        } else {
            viewport.value.scrollLeft = value;
        }
        measure();
    }
}

/**
 * Start dragging a thumb or centre it on a track click.
 * @param axis
 * @param event
 */
function start(axis: 'vertical' | 'horizontal', event: PointerEvent): void {
    if (event.button !== 0) {
        return;
    }
    event.preventDefault();
    const track = event.currentTarget as HTMLElement;
    const bounds = track.getBoundingClientRect();
    const point = axis === 'vertical' ? event.clientY : event.clientX;
    const data = geometry(axis);
    if (!(event.target as HTMLElement).hasAttribute('data-scroll-thumb')) {
        const origin = axis === 'vertical' ? bounds.top : bounds.left;
        scroll(
            axis,
            ((point - origin - data.thumb / 2) / Math.max(1, data.length - data.thumb)) *
                data.range,
        );
    }
    dragging.value = axis;
    dragStart = point;
    scrollStart = geometry(axis).offset;
    dragTrack = track;
    pointerId = event.pointerId;
    track.setPointerCapture(event.pointerId);
}

/**
 * Translate pointer movement into native scroll offsets.
 * @param event
 */
function move(event: PointerEvent): void {
    const axis = dragging.value;
    if (axis && event.pointerId === pointerId) {
        const data = geometry(axis);
        const point = axis === 'vertical' ? event.clientY : event.clientX;
        scroll(
            axis,
            scrollStart +
                ((point - dragStart) / Math.max(1, data.length - data.thumb)) * data.range,
        );
    }
}

/**
 * Release pointer capture after dragging or unmounting.
 */
function stop(): void {
    if (pointerId !== undefined && dragTrack?.hasPointerCapture(pointerId)) {
        dragTrack.releasePointerCapture(pointerId);
    }
    dragging.value = null;
    dragTrack = undefined;
    pointerId = undefined;
}

/**
 * Support arrow keys, paging and range endpoints on each scrollbar.
 * @param axis
 * @param event
 */
function navigate(axis: 'vertical' | 'horizontal', event: KeyboardEvent): void {
    const data = geometry(axis);
    const page = axis === 'vertical' ? metrics.value.height : metrics.value.width;
    const changes: Record<string, number> =
        axis === 'vertical' ? { ArrowDown: 40, ArrowUp: -40 } : { ArrowRight: 40, ArrowLeft: -40 };
    changes.PageDown = page * 0.9;
    changes.PageUp = -page * 0.9;
    if (event.key === 'Home' || event.key === 'End' || event.key in changes) {
        event.preventDefault();
        scroll(
            axis,
            event.key === 'Home'
                ? 0
                : event.key === 'End'
                  ? data.range
                  : data.offset + changes[event.key]!,
        );
    }
}

onMounted(() => {
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(viewport.value!);
    resizeObserver.observe(content.value!);
    mutationObserver = new MutationObserver(schedule);
    mutationObserver.observe(content.value!, {
        childList: true,
        subtree: true,
        characterData: true,
    });
    measure();
});

onBeforeUnmount(() => {
    clearTimeout(scrollTimer);
    cancelAnimationFrame(frame);
    resizeObserver?.disconnect();
    mutationObserver?.disconnect();
    stop();
});

defineExpose({ viewport, update: measure });
</script>
