<template>
    <div
        class="rat-accordion-content"
        :inert="!open"
        :aria-hidden="!open"
        :data-state="open ? 'open' : 'closed'"
        :id="id + '-content'"
        role="region"
        :aria-labelledby="id + '-trigger'">
        <div><slot /></div>
    </div>
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type AccordionContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { useItem } from './context';

defineSlots<AccordionContentSlots>();
const { id, open } = useItem();
</script>
