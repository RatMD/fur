<template>
    <div
        :class="
            cn(
                'bar flex items-center min-w-0 flex-wrap justify-between gap-1 border-b border-solid border-b-[color:var(--browser-divider,var(--border))]',
                $props.class,
            )
        ">
        <div
            ref="list"
            role="tablist"
            @keydown="navigate"
            :aria-label="label"
            class="choices flex items-center min-w-0 flex-wrap">
            <slot />
        </div>
        <slot name="actions" />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TabsListProps = {
    class?: HTMLAttributes['class'];
    label: string;
    loop?: boolean;
};

export type TabsListSlots = { default?: Slot; actions?: Slot };
</script>

<script lang="ts" setup>
import { onMounted, onUpdated, ref } from 'vue';
import { cn } from '../../support/classNames';
import { useTabs } from './context';
const props = withDefaults(defineProps<TabsListProps>(), { loop: true });

defineSlots<TabsListSlots>();

const group = useTabs();
const list = ref<HTMLElement>();

/**
 * Read the current display order, skipping disabled and hidden tabs.
 * @returns Enabled buttons belonging to this list.
 */
function buttons() {
    return Array.from(
        list.value?.querySelectorAll<HTMLButtonElement>(
            'button[role="tab"]:enabled:not([hidden])',
        ) ?? [],
    ).filter((button) => button.closest('[role="tablist"]') === list.value);
}

/**
 * Select the first available tab on mount or after removing the active one.
 */
function ensureSelection() {
    const available = buttons();
    if (available[0] && !available.some((button) => button.value === group.active.value)) {
        group.select(available[0].value);
    }
}

/**
 * Move focus within this tab list, respecting RTL and manual activation.
 * @param event
 */
function navigate(event: KeyboardEvent) {
    const { key, target } = event;
    if (
        !(target instanceof HTMLButtonElement) ||
        !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)
    ) {
        return;
    }
    const available = buttons();
    const index = available.indexOf(target);
    if (index < 0) {
        return;
    }
    event.preventDefault();
    const rtl = getComputedStyle(target).direction === 'rtl';
    const step = (key === 'ArrowRight') !== rtl ? 1 : -1;
    const next = key === 'Home' ? 0 : key === 'End' ? available.length - 1 : index + step;
    const button = available[props.loop ? (next + available.length) % available.length : next];
    if (button) {
        button.focus();
        if (group.automatic.value) {
            group.select(button.value);
        }
    }
}

onMounted(ensureSelection);
onUpdated(ensureSelection);
</script>
