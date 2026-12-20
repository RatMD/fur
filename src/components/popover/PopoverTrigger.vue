<template><component :is="trigger" /></template>

<script lang="ts">
import type { Slot } from 'vue';

export type PopoverTriggerProps = { asChild?: boolean };
export type PopoverTriggerSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { renderButton } from '../floating/button';
import { useLayer } from '../floating/context';

const props = defineProps<PopoverTriggerProps>();
const slots = defineSlots<PopoverTriggerSlots>();
const layer = useLayer('popover');

/**
 * Render the trigger with its accessible state and event handlers.
 * @returns The trigger node or null for an empty child slot.
 */
function trigger() {
    const open = layer.open.value;
    return renderButton(props.asChild, slots.default, {
        ref: layer.setAnchor,
        'aria-haspopup': 'dialog',
        'aria-expanded': open,
        'aria-controls': open ? layer.id : undefined,
        ...(layer.disabled.value ? { disabled: true } : {}),
        onClick: () => layer.setOpen(!layer.open.value),
    });
}
</script>
