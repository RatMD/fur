<template>
    <span
        data-slot="preview-title"
        :class="cn('min-w-0 break-words text-xs font-semibold', $props.class)">
        <slot />
    </span>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewTitleProps = {
    class?: HTMLAttributes['class'];
};

export type PreviewTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<PreviewTitleProps>();

defineSlots<PreviewTitleSlots>();
</script>
