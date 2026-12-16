<template>
    <component
        :is="as"
        data-slot="card-title"
        :class="
            cn(
                'rat-card-title m-0 text-[color:var(--card-foreground,var(--foreground))] text-[24px] leading-[1.2] tracking-[-0.8px] font-extrabold',
                $props.class,
            )
        ">
        <slot />
    </component>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardTitleProps = {
    class?: HTMLAttributes['class'];
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div';
};

export type CardTitleSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<CardTitleProps>(), { as: 'h2' });
defineSlots<CardTitleSlots>();
</script>
