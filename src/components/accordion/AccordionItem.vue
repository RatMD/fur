<template>
    <div class="rat-accordion-item" :data-state="open ? 'open' : 'closed'">
        <slot :open="open" />
    </div>
</template>

<script lang="ts">
import type { Slot } from 'vue';

export type AccordionItemProps = { value: string; disabled?: boolean };
export type AccordionItemSlots = { default?: Slot<{ open: boolean }> };
</script>

<script lang="ts" setup>
import { computed, inject, provide, useId } from 'vue';
import { rootKey, itemKey } from './context';

const props = defineProps<AccordionItemProps>();
defineSlots<AccordionItemSlots>();
const root = inject(rootKey);
if (!root) {
    throw new Error('AccordionItem requires an AccordionRoot.');
}
const open = computed(() => root.isOpen(props.value));
const disabled = computed(() => props.disabled || root.disabled.value);
provide(itemKey, { id: useId(), open, disabled, toggle: () => root.toggle(props.value) });
</script>
