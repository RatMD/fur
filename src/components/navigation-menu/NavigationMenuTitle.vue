<template>
    <h3 :class="cn('relative m-0 px-4 py-2 text-sm font-bold', $props.class)"><slot /></h3>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type NavigationMenuTitleProps = { class?: HTMLAttributes['class'] };
export type NavigationMenuTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<NavigationMenuTitleProps>();
defineSlots<NavigationMenuTitleSlots>();
</script>
