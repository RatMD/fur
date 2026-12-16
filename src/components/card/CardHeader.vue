<template>
    <header
        data-slot="card-header"
        :class="
            cn(
                'rat-card-header grid min-w-0 [&>:not(.rat-card-action)]:col-start-1 gap-y-2.5 items-start [&:has(>.rat-card-action)]:grid-cols-[minmax(0,1fr)_auto] [&:has(>.rat-card-action)]:gap-x-4 [&>.eyebrow]:mb-0',
                $props.class,
            )
        ">
        <slot />
    </header>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardHeaderProps = {
    class?: HTMLAttributes['class'];
};

export type CardHeaderSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CardHeaderProps>();
defineSlots<CardHeaderSlots>();
</script>
