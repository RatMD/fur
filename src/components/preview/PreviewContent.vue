<template>
    <TabsContent
        data-slot="preview-content"
        value="preview"
        :class="cn('rat-browser-main min-w-0 rounded-[0_0_11px_11px] col-start-1', $props.class)">
        <slot />
    </TabsContent>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewContentProps = {
    class?: HTMLAttributes['class'];
};

export type PreviewContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import { TabsContent } from '../tabs';
defineProps<PreviewContentProps>();

defineSlots<PreviewContentSlots>();
</script>
