<template>
    <ul
        :class="
            cn(
                'rat-feature-list box-border [&_*]:box-border grid grid-cols-1',
                'gap-y-[var(--feature-row-gap,24px)] gap-x-[var(--feature-column-gap,32px)] m-0 p-0 list-none',
                'text-[color:var(--foreground)] font-sans',
                layout === 'grid' && [
                    'grid-cols-[repeat(var(--feature-columns),minmax(0,1fr))]',
                    'max-[1100px]:grid-cols-[repeat(var(--feature-tablet-columns),minmax(0,1fr))]',
                    'max-[540px]:grid-cols-1',
                ],
                layout === 'horizontal' && [
                    'flex flex-wrap [&_>_li]:flex-[1_1_var(--feature-min-width,220px)] max-[540px]:flex-col',
                    'max-[540px]:[&_>_li]:basis-auto',
                ],
                $props.class,
            )
        "
        :data-layout="layout"
        :style="{
            '--feature-columns': columns,
            '--feature-tablet-columns': Math.min(columns, 2),
            '--feature-colour': colour,
        }">
        <slot />
    </ul>
</template>

<script lang="ts">
import type { FeatureLayout } from './types';
import type { HTMLAttributes, Slot } from 'vue';
export type FeaturesProps = {
    class?: HTMLAttributes['class'];
    layout?: FeatureLayout;
    columns?: 1 | 2 | 3 | 4 | 5 | 6;
    colour?: string;
};

export type FeaturesSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<FeaturesProps>(), { layout: 'vertical', columns: 2 });

defineSlots<FeaturesSlots>();
</script>
