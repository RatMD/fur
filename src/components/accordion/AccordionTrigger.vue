<template>
    <button
        type="button"
        class="rat-accordion-trigger"
        :id="id + '-trigger'"
        :aria-controls="id + '-content'"
        :aria-expanded="open"
        :disabled="disabled"
        @click="toggle">
        <span><slot /></span>
    </button>
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type AccordionTriggerSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { useItem } from './context';

defineSlots<AccordionTriggerSlots>();
const { id, open, disabled, toggle } = useItem();
</script>
