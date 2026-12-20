<template>
    <component :is="as" class="rat-accordion-header"><slot /></component>
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type AccordionHeaderProps = { as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' };
export type AccordionHeaderSlots = { default?: Slot };
</script>

<script lang="ts" setup>
withDefaults(defineProps<AccordionHeaderProps>(), { as: 'h3' });
defineSlots<AccordionHeaderSlots>();
</script>
