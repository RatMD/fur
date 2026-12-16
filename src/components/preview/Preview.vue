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
                colorScheme === 'dark' && [
                    '[--browser-bg:#111214] [--browser-chrome:#1d1f22] [--browser-text:#f2f3f5]',
                    '[--browser-muted:#a4a9b2] [--browser-border:#44484f] [--browser-divider:#30343a]',
                    '[--browser-accent:#53d7bd] scheme-dark shadow-[0_16px_48px_#0004,_0_2px_6px_#0003]',
                ],
                'grid grid-cols-[minmax(0,1fr)] [&:has(>.rat-browser-settings)]:grid-cols-[minmax(0,1fr)_280px] [&:has(>.rat-browser-settings)]:[--source-max-height:604px] max-[761px]:[&:has(>.rat-browser-settings)]:grid-cols-[minmax(0,1fr)]',
                $props.class,
            )
        "
        :data-browser-scheme="colorScheme"
        :aria-label="label">
        <slot :value="value" />
    </Tabs>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewProps = {
    class?: HTMLAttributes['class'];
    modelValue?: string;
    defaultValue?: string;
    label?: string;
    colorScheme?: 'light' | 'dark';
};
export type PreviewEmits = { 'update:modelValue': [value: string] };
export type PreviewSlots = { default?: Slot<{ value: string | undefined }> };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import Tabs from '../tabs/Tabs.vue';
withDefaults(defineProps<PreviewProps>(), {
    defaultValue: 'preview',
    label: 'Component preview',
    colorScheme: 'light',
});
const emit = defineEmits<PreviewEmits>();
defineSlots<PreviewSlots>();
</script>
