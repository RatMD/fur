<template>
    <div
        data-slot="card-action"
        :class="
            cn(
                'rat-card-action col-start-2 row-start-1 row-span-3 self-start justify-self-end',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CardActionProps = {
    class?: HTMLAttributes['class'];
};

export type CardActionSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CardActionProps>();
defineSlots<CardActionSlots>();
</script>
