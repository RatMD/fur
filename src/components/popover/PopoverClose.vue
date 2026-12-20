<template><component :is="closeButton" /></template>

<script lang="ts">
import type { Slot } from 'vue';

export type PopoverCloseProps = { asChild?: boolean };
export type PopoverCloseSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { renderButton } from '../floating/button';
import { useLayer } from '../floating/context';

const props = defineProps<PopoverCloseProps>();
const slots = defineSlots<PopoverCloseSlots>();
const layer = useLayer('popover');

/**
 * Render the control that dismisses the popover.
 * @returns The close button or its slotted replacement.
 */
function closeButton() {
    return renderButton(props.asChild, slots.default, { onClick: () => layer.setOpen(false) });
}
</script>
