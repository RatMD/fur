<template>
    <slot :open="open" />
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type TooltipRootProps = {
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    delayDuration?: number;
    feedback?: string;
    target?: HTMLElement;
};
export type TooltipRootEmits = { 'update:open': [value: boolean] };
export type TooltipRootSlots = { default?: Slot<{ open: boolean }> };
</script>

<script lang="ts" setup>
import { inject, onBeforeUnmount, provide, watch } from 'vue';
import { provideLayer } from '../floating/context';
import { delayKey, tooltipKey } from './context';

const props = withDefaults(defineProps<TooltipRootProps>(), { open: undefined });
const emit = defineEmits<TooltipRootEmits>();
defineSlots<TooltipRootSlots>();
const { open, setOpen, anchor } = provideLayer('tooltip', props, (value) =>
    emit('update:open', value),
);
const delay = inject(delayKey, () => 300);
let timer: ReturnType<typeof setTimeout> | undefined;
let focused = false;
let pressed = false;

/**
 * Cancel the pending tooltip timer.
 */
function cancel() {
    clearTimeout(timer);
}

/**
 * Cancel any timer and close the tooltip.
 */
function close() {
    cancel();
    setOpen(false);
}

/**
 * Show the hint on focus or schedule it after a pointer enters.
 * @param event Focus or pointer event from the trigger.
 */
function show(event: FocusEvent | PointerEvent) {
    if (
        props.feedback !== undefined ||
        props.disabled ||
        pressed ||
        ('pointerType' in event && event.pointerType === 'touch')
    ) {
        return;
    }
    cancel();
    if (event.type === 'focus') {
        focused = true;
        setOpen(true);
    } else if (!open.value) {
        timer = setTimeout(() => setOpen(true), props.delayDuration ?? delay());
    }
}

/**
 * Allow the pointer to move between the trigger and the hint before closing.
 */
function leave() {
    pressed = false;
    cancel();
    if (!focused && open.value && props.feedback === undefined) {
        timer = setTimeout(close, 120);
    }
}

/**
 * Clear keyboard focus and dismiss the hint.
 */
function blur() {
    focused = false;
    close();
}
provide(tooltipKey, {
    show,
    leave,
    blur,
    cancel,
    close,
    target: () => props.target ?? anchor.value,

    /**
     * Suppress focus feedback while the trigger is pressed.
     */
    press() {
        pressed = true;
        close();
    },

    /**
     * Allow focus to show the tooltip again after a pointer press.
     */
    release() {
        pressed = false;
    },
});
watch([() => props.feedback, () => props.target], ([message]) => {
    if (message !== undefined || props.target) {
        cancel();
        setOpen(Boolean(message));
    } else {
        close();
    }
});
if (props.feedback) {
    setOpen(true);
}
watch(() => props.disabled, blur);
watch(
    open,
    (visible, _, cleanup) => {
        if (!visible || typeof document === 'undefined') {
            return;
        }

        /**
         * Dismiss the open layer when Escape is pressed.
         * @param event Keyboard event from the document.
         */
        const escape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                close();
            }
        };
        document.addEventListener('keydown', escape);
        cleanup(() => document.removeEventListener('keydown', escape));
    },
    { immediate: true },
);
onBeforeUnmount(cancel);
</script>
