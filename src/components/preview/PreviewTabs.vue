<template>
    <TabsList
        data-slot="preview-tabs"
        :label="label"
        :class="cn('rat-browser-tabs border-0 [&_.choices]:gap-0.5', $props.class)">
        <slot>
            <TabsTrigger
                v-for="tab in views"
                :key="tab.value"
                :value="tab.value"
                :data-tab="tab.value"
                :aria-label="tab.label"
                :title="tab.label"
                class="rat-browser-icon-button grid size-7 shrink-0 place-items-center rounded-md border border-solid border-transparent bg-transparent p-0 text-[color:var(--browser-muted)] cursor-pointer hover:border-[color:var(--browser-border)] hover:bg-[color:var(--browser-bg)] hover:text-[color:var(--browser-accent)] data-[state=active]:shadow-none data-[state=active]:border-[color:var(--browser-border)] data-[state=active]:bg-[color:var(--browser-bg)] data-[state=active]:text-[color:var(--browser-accent)]">
                <component :is="tab.icon" :size="16" aria-hidden="true" />
            </TabsTrigger>
        </slot>
    </TabsList>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewTabsProps = {
    class?: HTMLAttributes['class'];
    label?: string;
};

export type PreviewTabsSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { IconEye, IconCode } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';
import { TabsList, TabsTrigger } from '../tabs';
withDefaults(defineProps<PreviewTabsProps>(), { label: 'View' });

defineSlots<PreviewTabsSlots>();
const views = [
    { value: 'preview', label: 'Preview', icon: IconEye },
    { value: 'source', label: 'Source', icon: IconCode },
];
</script>
