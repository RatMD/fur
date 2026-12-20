<template>
    <button
        :id="id + '-trigger'"
        type="button"
        :class="cn(triggerClasses, layout === 'columns' && 'rat-examples-trigger', $props.class)"
        :aria-expanded="open"
        :aria-controls="id"
        @click="toggle"
        @keydown.down.prevent="focusFirst">
        <slot />
        <IconChevronDown class="rat-nav-chevron" :size="14" aria-hidden="true" />
    </button>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type NavigationMenuTriggerProps = { class?: HTMLAttributes['class'] };
export type NavigationMenuTriggerSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { IconChevronDown } from '@tabler/icons-vue';
import { nextTick } from 'vue';
import { cn } from '../../support/classNames';
import { triggerClasses, useItem } from './context';
defineProps<NavigationMenuTriggerProps>();
defineSlots<NavigationMenuTriggerSlots>();
const { id, open, toggle, layout } = useItem();
/**
 * Open a disclosure and focus its first interactive child.
 * @returns A promise that resolves after rendering.
 */
async function focusFirst() {
    if (!open.value) {
        toggle();
    }
    await nextTick();
    document
        .getElementById(id)
        ?.querySelector<HTMLElement>('a[href],button:not(:disabled),[tabindex="0"]')
        ?.focus();
}
</script>
