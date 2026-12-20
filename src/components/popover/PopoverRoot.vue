<template>
    <slot :open="open" />
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type PopoverRootProps = { open?: boolean; defaultOpen?: boolean; disabled?: boolean };
export type PopoverRootEmits = { 'update:open': [value: boolean] };
export type PopoverRootSlots = { default?: Slot<{ open: boolean }> };
</script>

<script lang="ts" setup>
import { provideLayer } from '../floating/context';

const props = withDefaults(defineProps<PopoverRootProps>(), { open: undefined });
const emit = defineEmits<PopoverRootEmits>();
defineSlots<PopoverRootSlots>();
const { open } = provideLayer('popover', props, (value) => emit('update:open', value));
</script>
