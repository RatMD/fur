<template>
    <component
        data-slot="feature-title"
        :is="as"
        :class="
            cn(
                'rat-feature-list-title m-0 text-inherit text-[14px] font-semibold leading-[24px]',
                $props.class,
            )
        ">
        <slot />
    </component>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type FeatureTitleProps = {
    class?: HTMLAttributes['class'];
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div';
};

export type FeatureTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<FeatureTitleProps>(), { as: 'h3' });

defineSlots<FeatureTitleSlots>();
</script>
