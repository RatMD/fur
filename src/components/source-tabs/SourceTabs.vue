<template>
    <div
        ref="root"
        :class="
            cn(
                'rat-integration-code my-5 mx-0 min-w-0 overflow-hidden border border-solid',
                'border-[color:var(--border)] bg-[color:var(--surface-muted)]',
                '[--browser-bg:var(--surface-muted)] [--browser-text:var(--foreground)]',
                '[--browser-muted:var(--foreground-muted)] [--browser-divider:var(--border)]',
                $props.class,
            )
        "
        :data-browser-scheme="colorScheme">
        <Tabs
            :model-value="modelValue"
            :default-value="defaultValue"
            @update:model-value="emit('update:modelValue', $event)"
            v-slot="{ value }">
            <slot :value="value" :visible="visible" />
        </Tabs>
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceTabsProps = {
    class?: HTMLAttributes['class'];
    modelValue?: string;
    defaultValue?: string;
    colorScheme?: 'light' | 'dark';
};
export type SourceTabsEmits = { 'update:modelValue': [value: string] };
export type SourceTabsSlots = { default?: Slot<{ value: string | undefined; visible: boolean }> };
</script>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { cn } from '../../support/classNames';
import Tabs from '../tabs/Tabs.vue';
defineProps<SourceTabsProps>();
const emit = defineEmits<SourceTabsEmits>();
defineSlots<SourceTabsSlots>();
const root = ref<HTMLElement>();
const visible = ref(false);
let observer: IntersectionObserver | undefined;
onMounted(() => {
    if (!window.IntersectionObserver) {
        visible.value = true;
        return;
    }
    observer = new IntersectionObserver(
        (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                visible.value = true;
                observer?.disconnect();
            }
        },
        { rootMargin: '250px' },
    );
    if (root.value) {
        observer.observe(root.value);
    }
});
onBeforeUnmount(() => observer?.disconnect());
</script>
