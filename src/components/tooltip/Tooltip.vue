<template>
    <component :is="trigger()" />
    <Teleport to="body">
        <Transition
            enter-active-class="motion-safe:animate-[fur-tip-in_160ms_ease-out_both]"
            leave-active-class="motion-safe:animate-[fur-tip-out_120ms_ease-in_both]">
            <div
                v-if="open"
                :id="id"
                ref="panel"
                role="tooltip"
                :data-side="placement"
                :class="
                    cn(
                        'rat-tooltip fixed z-[10000] box-border max-w-[min(280px,calc(100vw_-_16px))] rounded-none bg-[#101214]',
                        'px-[11px] py-[7px] font-sans text-xs font-medium leading-normal wrap-anywhere text-white',
                        'dark:bg-white dark:text-[#101214] data-[side=top]:[--offset:0_5px]',
                        'data-[side=bottom]:[--offset:0_-5px] data-[side=left]:[--offset:5px_0]',
                        'data-[side=right]:[--offset:-5px_0]',
                        $props.class,
                    )
                "
                :style="position"
                @pointerenter="cancelTimer"
                @pointerleave="leave">
                <slot name="content">{{ text }}</slot>
                <svg
                    v-if="arrow"
                    width="12"
                    height="6"
                    viewBox="0 0 12 6"
                    aria-hidden="true"
                    class="tip-arrow absolute fill-[#101214] dark:fill-white"
                    :style="arrowStyle">
                    <path d="M0 0h12L6 6Z" />
                </svg>
            </div>
        </Transition>
    </Teleport>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TooltipProps = {
    class?: HTMLAttributes['class'];
    text?: string;
    side?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
    arrow?: boolean;
    disabled?: boolean;
};

export type TooltipSlots = {
    default?: Slot;
    content?: Slot;
};
</script>

<script lang="ts" setup>
import {
    cloneVNode,
    Comment,
    onBeforeUnmount,
    ref,
    useId,
    useTemplateRef,
    watch,
    watchPostEffect,
} from 'vue';
import { cn } from '../../support/classNames';
import { placeTooltip } from './position';

const props = withDefaults(defineProps<TooltipProps>(), { side: 'top', delay: 300, arrow: true });
const slots = defineSlots<TooltipSlots>();
const id = useId();
const panel = useTemplateRef<HTMLDivElement>('panel');
const open = ref(false);
const placement = ref(props.side);
const position = ref({});
const arrowStyle = ref({});
let anchor: Element | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let focused = false;
let pressed = false;

/** Cancel a pending hover or leave delay. */
function cancelTimer() {
    clearTimeout(timer);
}

/** Dismiss the tooltip and cancel any pending opening. */
function close() {
    cancelTimer();
    open.value = false;
}

/**
 * Open immediately for keyboard focus or after the configured hover delay.
 * @param event
 */
function show(event: FocusEvent | PointerEvent) {
    if (props.disabled || pressed || ('pointerType' in event && event.pointerType === 'touch')) {
        return;
    }
    anchor = event.currentTarget as Element;
    cancelTimer();
    if (event.type === 'focus') {
        focused = true;
        open.value = true;
    } else if (!open.value) {
        timer = setTimeout(() => {
            open.value = true;
        }, props.delay);
    }
}

/** Allow the pointer to cross the gap between the trigger and the panel. */
function leave() {
    pressed = false;
    cancelTimer();
    if (!focused && open.value) {
        timer = setTimeout(close, 120);
    }
}

/** Keep pointer clicks from reopening the tooltip through focus. */
function press() {
    pressed = true;
    close();
}

/** Reset the pointer state after a click or cancellation. */
function release() {
    pressed = false;
}

/** Clear keyboard focus when leaving the trigger. */
function blur() {
    focused = false;
    close();
}

/**
 * Attach listeners without adding a wrapper or replacing existing descriptions.
 * @returns The original trigger with tooltip behavior.
 */
function trigger() {
    const child = slots.default?.().find((node) => node.type !== Comment);
    if (!child) {
        return null;
    }
    const describedBy = child.props?.['aria-describedby'];
    return cloneVNode(child, {
        'aria-describedby': open.value ? [describedBy, id].filter(Boolean).join(' ') : describedBy,
        onPointerenter: show,
        onPointerleave: leave,
        onPointerdown: press,
        onPointerup: release,
        onPointercancel: release,
        onFocus: show,
        onBlur: blur,
        onClick: close,
    });
}

/**
 * Dismiss even when the trigger was opened by hovering without focus.
 * @param event
 */
function escape(event: KeyboardEvent) {
    if (event.key === 'Escape') {
        close();
    }
}

watch(() => props.disabled, blur);
onBeforeUnmount(cancelTimer);

watchPostEffect((cleanup) => {
    const target = anchor;
    const element = panel.value;
    if (!open.value || !target || !element) {
        return;
    }
    const side = props.side;
    const arrow = props.arrow;

    /** Follow the trigger when its size or scroll position changes. */
    function update() {
        if (!target?.isConnected || !element) {
            return close();
        }
        const result = placeTooltip(target.getBoundingClientRect(), element, side, arrow);
        placement.value = result.side;
        position.value = result.position;
        arrowStyle.value = result.arrowStyle;
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(target);
    observer.observe(element);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    document.addEventListener('keydown', escape);
    cleanup(() => {
        observer.disconnect();
        window.removeEventListener('resize', update);
        window.removeEventListener('scroll', update, true);
        document.removeEventListener('keydown', escape);
    });
});
</script>
