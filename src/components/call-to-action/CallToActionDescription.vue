<template>
    <p
        data-slot="call-to-action-description"
        :class="cn('mt-[21px] mb-0 mx-0 text-[16px] leading-[1.65]', $props.class)">
        <slot />
    </p>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CallToActionDescriptionProps = {
    class?: HTMLAttributes['class'];
};

export type CallToActionDescriptionSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<CallToActionDescriptionProps>();

defineSlots<CallToActionDescriptionSlots>();
</script>
