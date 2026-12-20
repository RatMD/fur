<template>
    <button
        type="button"
        role="tab"
        :id="group.id + '-tab-' + key"
        :aria-controls="group.id + '-panel-' + key"
        :aria-selected="selected"
        :data-state="selected ? 'active' : 'inactive'"
        :tabindex="selected ? 0 : -1"
        @click="group.select(value)"
        data-slot="tabs-trigger"
        :value="value"
        :disabled="disabled"
        :class="
            cn(
                'bg-transparent text-[color:var(--browser-muted,var(--foreground-muted))] p-3 pb-3.5 -mb-px border-0 font-sans font-semibold text-xs leading-[1.5] cursor-pointer hover:text-[color:var(--browser-accent,var(--accent-readable))] data-[state=active]:text-[color:var(--browser-accent,var(--accent-readable))] data-[state=active]:shadow-[inset_0_-3px_var(--browser-accent,var(--accent-readable))] disabled:opacity-50 disabled:cursor-not-allowed',
                $props.class,
            )
        ">
        <slot />
    </button>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TabsTriggerProps = {
    class?: HTMLAttributes['class'];
    value: string;
    disabled?: boolean;
};

export type TabsTriggerSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed } from 'vue';
import { cn } from '../../support/classNames';
import { useTabs } from './context';
const props = defineProps<TabsTriggerProps>();

defineSlots<TabsTriggerSlots>();

const group = useTabs();
const key = computed(() => encodeURIComponent(props.value));
const selected = computed(() => group.active.value === props.value);
</script>
