<template>
    <div :class="cn('rat-footer-navigation flex flex-col items-start gap-2.5', $props.class)">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterGroupProps = { class?: HTMLAttributes['class'] };
export type SiteFooterGroupSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterGroupProps>();
defineSlots<SiteFooterGroupSlots>();
</script>
