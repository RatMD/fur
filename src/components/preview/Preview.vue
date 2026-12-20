<template>
    <Tabs
        as="section"
        :model-value="modelValue"
        :default-value="defaultValue"
        @update:model-value="emit('update:modelValue', $event)"
        :unmount-on-hide="false"
        v-slot="{ value }"
        :class="
            cn(
                'rat-browser relative min-w-0 m-0 border border-solid border-[color:var(--browser-border)] rounded-[12px]',
                'bg-[color:var(--browser-bg)] text-[color:var(--browser-text)] scheme-light',
                'shadow-[0_16px_48px_#00000014,_0_2px_6px_#0000000a] text-sm isolate',
                'has-[.rat-select.is-open]:z-20 box-border [&_*]:box-border font-sans [--browser-bg:#fff]',
                '[--browser-chrome:#f5f5f7] [--browser-text:#202124] [--browser-muted:#666b73]',
                '[--browser-border:#cbd0d5] [--browser-divider:#e4e6e9] [--browser-accent:#087c68]',
                '[&_:focus-visible]:outline-2 [&_:focus-visible]:outline-[color:var(--browser-accent)] [&_:focus-visible]:-outline-offset-2',
                scheme === 'dark' && [
                    '[--browser-bg:#111214] [--browser-chrome:#1d1f22] [--browser-text:#f2f3f5]',
                    '[--browser-muted:#a4a9b2] [--browser-border:#44484f] [--browser-divider:#30343a]',
                    '[--browser-accent:#53d7bd] scheme-dark shadow-[0_16px_48px_#0004,_0_2px_6px_#0003]',
                ],
                'grid grid-cols-[minmax(0,1fr)] [&:has(>.rat-browser-settings)]:grid-cols-[minmax(0,1fr)_280px] [&:has(>.rat-browser-settings)]:[--source-max-height:604px] max-[761px]:[&:has(>.rat-browser-settings)]:grid-cols-[minmax(0,1fr)]',
                $props.class,
            )
        "
        :data-palette="source !== undefined ? selectedPalette : undefined"
        :data-browser-scheme="scheme"
        :aria-label="label">
        <template v-if="source !== undefined">
            <PreviewToolbar
                :source="source"
                v-model:scheme="scheme"
                v-model:palette="selectedPalette">
                <slot name="actions" />
            </PreviewToolbar>
            <PreviewContent><slot :value="value" /></PreviewContent>
            <PreviewSource class="py-3.5 [--source-max-height:300px]">
                <Source v-if="value === 'source'" :source="source" :language="language" />
            </PreviewSource>
            <slot name="settings" />
        </template>
        <slot v-else :value="value" />
    </Tabs>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewProps = {
    class?: HTMLAttributes['class'];
    modelValue?: string;
    defaultValue?: string;
    label?: string;
    source?: string;
    language?: string;
    palette?: 'rat' | 'pytes';
    colorScheme?: 'light' | 'dark';
};
export type PreviewEmits = {
    'update:modelValue': [value: string];
    'update:palette': [value: 'rat' | 'pytes'];
    'update:colorScheme': [value: 'light' | 'dark'];
};
export type PreviewSlots = {
    actions?: Slot;
    settings?: Slot;
    default?: Slot<{ value: string | undefined }>;
};
</script>

<script lang="ts" setup>
import { useModel } from 'vue';
import { cn } from '../../support/classNames';
import Source from '../source/Source.vue';
import Tabs from '../tabs/Tabs.vue';
import PreviewContent from './PreviewContent.vue';
import PreviewSource from './PreviewSource.vue';
import PreviewToolbar from './PreviewToolbar.vue';
const props = withDefaults(defineProps<PreviewProps>(), {
    defaultValue: 'preview',
    label: 'Component preview',
    language: 'vue',
    palette: 'rat',
    colorScheme: 'light',
});
const scheme = useModel(props, 'colorScheme');
const selectedPalette = useModel(props, 'palette');
const emit = defineEmits<PreviewEmits>();
defineSlots<PreviewSlots>();
</script>
