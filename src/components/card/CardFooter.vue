<template>
    <footer
        data-slot="card-footer"
        :class="
            cn(
                'rat-card-footer mt-auto flex flex-wrap items-center gap-3 min-w-0 [&_.button]:max-w-full',
                $props.class,
            )
        ">
        <slot />
    </footer>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardFooterProps = {
    class?: HTMLAttributes['class'];
};

export type CardFooterSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CardFooterProps>();
defineSlots<CardFooterSlots>();
</script>
