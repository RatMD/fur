<template>
    <div :class="cn('rat-header-desktop ml-auto max-[1051px]:hidden', $props.class)"><slot /></div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteHeaderNavigationProps = { class?: HTMLAttributes['class'] };
export type SiteHeaderNavigationSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteHeaderNavigationProps>();
defineSlots<SiteHeaderNavigationSlots>();
</script>
