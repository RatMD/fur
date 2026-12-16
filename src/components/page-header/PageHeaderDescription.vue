<template>
    <p
        data-slot="page-header-description"
        :class="
            cn(
                'rat-page-description max-w-[780px] text-[#bac6c0] text-[18px] leading-[1.7] max-[768px]:text-base',
                $props.class,
            )
        ">
        <slot />
    </p>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PageHeaderDescriptionProps = {
    class?: HTMLAttributes['class'];
};

export type PageHeaderDescriptionSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<PageHeaderDescriptionProps>();

defineSlots<PageHeaderDescriptionSlots>();
</script>
