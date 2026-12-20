<template>
    <Teleport :to="to" :disabled="disabled"><slot /></Teleport>
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type FloatingPortalProps = { to?: string | HTMLElement; disabled?: boolean };
export type FloatingPortalSlots = { default?: Slot };
</script>

<script lang="ts" setup>
withDefaults(defineProps<FloatingPortalProps>(), { to: 'body' });
defineSlots<FloatingPortalSlots>();
</script>
