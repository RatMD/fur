<template>
    <div :class="cn('relative grid min-w-0 content-start', $props.class)"><slot /></div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type NavigationMenuGroupProps = { class?: HTMLAttributes['class'] };
export type NavigationMenuGroupSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<NavigationMenuGroupProps>();
defineSlots<NavigationMenuGroupSlots>();
</script>
