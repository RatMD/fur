<template>
    <li
        data-slot="feature"
        :style="{ '--feature-item-colour': colour }"
        :class="cn('rat-feature-list-item flex items-start gap-3 min-w-0 m-0 p-0', $props.class)">
        <slot />
    </li>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type FeatureProps = {
    class?: HTMLAttributes['class'];
    colour?: string;
};

export type FeatureSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<FeatureProps>();

defineSlots<FeatureSlots>();
</script>
