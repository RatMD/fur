<template>
    <div data-slot="feature-content" :class="cn('rat-feature-list-content min-w-0', $props.class)">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type FeatureContentProps = {
    class?: HTMLAttributes['class'];
};

export type FeatureContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<FeatureContentProps>();

defineSlots<FeatureContentSlots>();
</script>
