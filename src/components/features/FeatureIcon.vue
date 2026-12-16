<template>
    <span
        data-slot="feature-icon"
        aria-hidden="true"
        :class="
            cn(
                'rat-feature-list-icon grid place-items-center shrink-0 mt-px text-[color:var(--feature-item-colour,var(--feature-colour,var(--color-success)))]',
                $props.class,
            )
        ">
        <slot><IconCircleCheck :size="24" :stroke-width="1.7" /></slot>
    </span>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type FeatureIconProps = {
    class?: HTMLAttributes['class'];
};

export type FeatureIconSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { IconCircleCheck } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';
defineProps<FeatureIconProps>();

defineSlots<FeatureIconSlots>();
</script>
