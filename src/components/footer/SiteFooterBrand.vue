<template>
    <div
        :class="
            cn(
                'rat-footer-brand min-w-0 [&_p]:mt-[17px] [&_p]:mb-0 [&_p]:text-[14px] [&_p]:leading-[1.85] [&_p]:text-[#a7b5ad] [&_.rat-social-list]:mt-[19px]',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterBrandProps = { class?: HTMLAttributes['class'] };
export type SiteFooterBrandSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterBrandProps>();
defineSlots<SiteFooterBrandSlots>();
</script>
