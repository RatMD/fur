<template>
    <details class="rat-accordion" :data-variant="variant" :name="name">
        <summary>
            <span>
                <slot name="title">{{ title }}</slot>
                <small
                    v-if="description"
                    class="block text-xs font-normal text-[color:var(--foreground-muted)]">
                    {{ description }}
                </small>
            </span>
        </summary>
        <div><slot /></div>
    </details>
</template>

<script lang="ts">
import type { AccordionVariant } from './context';
import type { Slot } from 'vue';

export type AccordionProps = {
    variant?: AccordionVariant;
    title?: string;
    description?: string;
    name?: string;
};
export type AccordionSlots = { default?: Slot; title?: Slot };
</script>

<script lang="ts" setup>
defineProps<AccordionProps>();
defineSlots<AccordionSlots>();
</script>
