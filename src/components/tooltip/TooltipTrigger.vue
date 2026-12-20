<template><component :is="trigger" /></template>

<script lang="ts">
import type { Slot } from 'vue';

export type TooltipTriggerProps = { asChild?: boolean };
export type TooltipTriggerSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { renderButton } from '../floating/button';
import { useLayer } from '../floating/context';
import { useTooltip } from './context';

const props = defineProps<TooltipTriggerProps>();
const slots = defineSlots<TooltipTriggerSlots>();
const layer = useLayer('tooltip');
const events = useTooltip();

/**
 * Render the trigger with its accessible state and event handlers.
 * @returns The trigger node or null for an empty child slot.
 */
function trigger() {
    return renderButton(props.asChild, slots.default, {
        ref: layer.setAnchor,
        'aria-describedby': layer.open.value ? layer.id : undefined,
        onPointerenter: events.show,
        onPointerleave: events.leave,
        onPointerdown: events.press,
        onPointerup: events.release,
        onPointercancel: events.release,
        onFocus: events.show,
        onBlur: events.blur,
        onClick: events.close,
    });
}
</script>
