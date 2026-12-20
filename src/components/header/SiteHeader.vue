<template>
    <header
        ref="root"
        :class="
            cn(
                'rat-header box-border [&_*]:box-border font-sans [--header-height:128px]',
                '[--rat-logo-width:max(360px,calc((100vw_-_1240px)_/_2_+_290px))]',
                '[--header-accent:var(--color-primary)] [--header-light-accent:var(--primary-on-light)]',
                '[--header-toggle-background:#354044] [--header-toggle-border:#718078]',
                '[--header-toggle-thumb:#e6eeeb] [--header-toggle-icon:#202628]',
                '[--header-hover-surface:color-mix(in_srgb,var(--header-light-accent)_9%,white)]',
                '[--header-muted:#bac6c0] relative z-40 min-h-[var(--header-height)] transition-[color]',
                'duration-280 text-[#f2f5f2] bg-rat-ink before:absolute before:top-0 before:inset-x-0',
                'before:bottom-auto before:h-[3px] before:z-6 before:bg-primary',
                '[&_:focus-visible]:outline-3 [&_:focus-visible]:outline-solid',
                '[&_:focus-visible]:outline-[color:var(--header-accent)] [&_:focus-visible]:outline-offset-4',
                'motion-reduce:transition-none max-[1151px]:[--rat-logo-width:300px]',
                'max-[1051px]:[--header-height:110px] max-[1051px]:[--rat-logo-width:310px]',
                'max-[768px]:[--header-height:168px] max-[768px]:[--rat-logo-width:100%]',
                { 'is-hero-open': heroOpen },
                active === 'selector' && headerActive,
                heroOpen && active !== 'selector' && headerDesktopActive,
                $props.class,
            )
        "
        @keydown.esc="dismiss"
        @focusout="blur">
        <slot :close="close" :mobile-open="mobileOpen" />
        <Transition
            enter-active-class="motion-safe:transition duration-280"
            leave-active-class="motion-safe:transition duration-280"
            enter-from-class="opacity-0"
            leave-to-class="opacity-0">
            <button
                v-if="heroOpen"
                class="rat-project-backdrop fixed top-[var(--header-height)] inset-x-0 bottom-0 z-0 w-full border-0 bg-[#0007] backdrop-blur-[3px] cursor-default"
                type="button"
                tabindex="-1"
                :aria-label="closeLabel ?? 'Close project menu'"
                @click="close" />
        </Transition>
    </header>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';
export type SiteHeaderProps = {
    class?: HTMLAttributes['class'];
    routeKey?: string;
    closeLabel?: string;
};
export type SiteHeaderSlots = { default?: Slot<{ close: () => void; mobileOpen: boolean }> };
</script>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { cn } from '../../support/classNames';
import { provideHeader } from './useHeader';
const headerActive =
    'text-[#202628] [--header-accent:var(--header-light-accent)] [--header-muted:#65756e] [--header-toggle-background:#e8edeb] [--header-toggle-border:#a6b4af] [--header-toggle-thumb:#fff] [--header-toggle-icon:#53605b]';
const headerDesktopActive =
    'min-[1051px]:text-[#202628] min-[1051px]:[--header-accent:var(--header-light-accent)] min-[1051px]:[--header-muted:#65756e] min-[1051px]:[--header-toggle-background:#e8edeb] min-[1051px]:[--header-toggle-border:#a6b4af] min-[1051px]:[--header-toggle-thumb:#fff] min-[1051px]:[--header-toggle-icon:#53605b]';

const props = defineProps<SiteHeaderProps>();
defineSlots<SiteHeaderSlots>();
const { active, mobileOpen, megaId, close } = provideHeader();
const root = ref<HTMLElement>();
const heroOpen = computed(
    () =>
        active.value === 'selector' ||
        (!!active.value && active.value === megaId.value && !mobileOpen.value),
);
let previousOverflow: string | undefined;
let breakpoint: MediaQueryList | undefined;
/**
 * Close the header and restore focus to the control that opened it.
 */
function dismiss(): void {
    const trigger = root.value?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
    close();
    trigger?.focus();
}

/**
 * Dismiss menus when a pointer interaction falls outside this header.
 * @param event
 */
function outside(event: PointerEvent): void {
    if (!root.value?.contains(event.target as Node)) {
        close();
    }
}

/**
 * Close a dropdown once keyboard focus leaves the header.
 * @param event
 */
function blur(event: FocusEvent): void {
    if (event.relatedTarget && !root.value?.contains(event.relatedTarget as Node)) {
        close();
    }
}

/**
 * Restore the page's original scrolling behaviour.
 */
function unlock(): void {
    if (previousOverflow !== undefined) {
        document.body.style.overflow = previousOverflow;
        previousOverflow = undefined;
    }
}

/**
 * Lock background scrolling only while mobile navigation is visible.
 */
function syncScroll(): void {
    if (typeof document === 'undefined') {
        return;
    }
    if ((mobileOpen.value || heroOpen.value) && breakpoint?.matches) {
        previousOverflow ??= document.body.style.overflow;
        document.body.style.overflow = 'hidden';
    } else {
        unlock();
    }
}

/**
 * Discard mobile panel state when crossing the desktop breakpoint.
 */
function resize(): void {
    close();
    syncScroll();
}

watch(() => props.routeKey, close);
watch([mobileOpen, heroOpen], syncScroll);
onMounted(() => {
    document.addEventListener('pointerdown', outside);
    breakpoint = window.matchMedia('(width < 1051px)');
    breakpoint.addEventListener('change', resize);
});
onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', outside);
    breakpoint?.removeEventListener('change', resize);
    unlock();
});
</script>
