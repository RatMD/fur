<template>
    <div
        :class="
            cn(
                'rat-footer-bottom flex justify-between flex-wrap gap-3 pt-6 pb-7 px-0 text-[12px] text-[#a6b6ac] [&_.rat-footer-note]:flex [&_.rat-footer-note]:items-center [&_.rat-footer-note]:gap-2 [&_svg]:shrink-0',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterBottomProps = { class?: HTMLAttributes['class'] };
export type SiteFooterBottomSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterBottomProps>();
defineSlots<SiteFooterBottomSlots>();
</script>
