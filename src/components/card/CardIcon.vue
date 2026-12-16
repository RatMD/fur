<template>
    <div
        aria-hidden="true"
        data-slot="card-icon"
        :class="
            cn(
                'rat-card-icon grid place-items-center shrink-0 w-15.5 h-[45px] text-[color:var(--card-accent,var(--accent-readable))] bg-[color-mix(in_srgb,var(--card-accent,var(--accent-readable))_12%,transparent)]',
                variant === 'plain' && 'w-auto h-auto justify-start bg-transparent',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardIconProps = {
    class?: HTMLAttributes['class'];
    variant?: 'badge' | 'plain';
};

export type CardIconSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<CardIconProps>(), { variant: 'badge' });
defineSlots<CardIconSlots>();
</script>
