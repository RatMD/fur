<template>
    <div
        data-slot="card-content"
        :class="
            cn(
                'rat-card-content flex flex-col items-start gap-4 min-w-0 text-sm leading-[1.8] [&>p]:m-0',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardContentProps = {
    class?: HTMLAttributes['class'];
};

export type CardContentSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CardContentProps>();
defineSlots<CardContentSlots>();
</script>
