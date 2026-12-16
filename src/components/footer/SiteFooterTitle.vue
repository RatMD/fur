<template>
    <h2
        :class="
            cn(
                'mt-2 mb-3 mx-0 text-white font-mono font-semibold text-[12px] leading-[normal] tracking-[1px] uppercase',
                $props.class,
            )
        ">
        <slot />
    </h2>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterTitleProps = { class?: HTMLAttributes['class'] };
export type SiteFooterTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterTitleProps>();
defineSlots<SiteFooterTitleSlots>();
</script>
