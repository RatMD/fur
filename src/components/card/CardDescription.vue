<template>
    <p
        data-slot="card-description"
        :class="
            cn(
                'rat-card-description m-0 text-[color:var(--card-muted,var(--foreground-muted))] text-sm leading-[1.8]',
                $props.class,
            )
        ">
        <slot />
    </p>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardDescriptionProps = {
    class?: HTMLAttributes['class'];
};

export type CardDescriptionSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CardDescriptionProps>();
defineSlots<CardDescriptionSlots>();
</script>
