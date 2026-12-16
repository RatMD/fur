<template>
    <div
        :class="
            cn(
                'rat-footer-row flex justify-between items-center gap-6 py-7 max-[768px]:items-start max-[768px]:flex-col text-[14px] leading-[1.9] text-[#abb9b1] [&_p]:m-0 [&_p]:whitespace-pre-line',
                bordered && 'border-x-0 border-y border-solid border-y-[#ffffff26]',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterRowProps = { class?: HTMLAttributes['class']; bordered?: boolean };
export type SiteFooterRowSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterRowProps>();
defineSlots<SiteFooterRowSlots>();
</script>
