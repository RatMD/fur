<template><slot /></template>

<script lang="ts">
import type { Slot } from 'vue';

export type TooltipProviderProps = { delayDuration?: number };
export type TooltipProviderSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { provide } from 'vue';
import { delayKey } from './context';

const props = withDefaults(defineProps<TooltipProviderProps>(), { delayDuration: 300 });
defineSlots<TooltipProviderSlots>();
provide(delayKey, () => props.delayDuration);
</script>
