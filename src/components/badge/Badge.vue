<template>
    <component
        :is="href != null ? 'a' : 'span'"
        :href="href"
        :style="color(variant)"
        :class="cn(badgeVariants({ variant, size, soft, link: href != null }), $props.class)"
        :data-size="size"
        :data-variant="variant">
        <component v-if="iconLeft" :is="iconLeft" size="1.2em" aria-hidden="true" />
        <slot />
        <span
            v-if="counter != null"
            class="count tabular-nums not-first:border-l not-first:border-solid not-first:border-current/30 not-first:pl-[0.45em]">
            {{ counter }}
        </span>
        <component v-if="iconRight" :is="iconRight" size="1.2em" aria-hidden="true" />
    </component>
</template>

<script lang="ts">
import type { Variant } from '../../colors';
import type { HTMLAttributes, Component, Slot } from 'vue';

export type BadgeProps = {
    class?: HTMLAttributes['class'];
    href?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: Variant;
    soft?: boolean;
    iconLeft?: Component;
    iconRight?: Component;
    counter?: string | number;
};

export type BadgeSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';
import { badgeVariants } from './variants';

const color = useColor();

withDefaults(defineProps<BadgeProps>(), { size: 'md', variant: 'primary' });
defineSlots<BadgeSlots>();
</script>
