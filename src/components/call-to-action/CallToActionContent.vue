<template>
    <div
        data-slot="call-to-action-content"
        :class="cn('rat-call-to-action-copy min-w-0', $props.class)">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CallToActionContentProps = {
    class?: HTMLAttributes['class'];
};

export type CallToActionContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CallToActionContentProps>();

defineSlots<CallToActionContentSlots>();
</script>
