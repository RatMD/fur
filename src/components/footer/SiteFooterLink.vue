<template>
    <a
        :class="
            cn(
                'block text-inherit text-[14px] no-underline transition-[color] duration-180 hover:text-primary',
                $props.class,
            )
        "
        :href="href">
        <slot />
    </a>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterLinkProps = { class?: HTMLAttributes['class']; href: string };
export type SiteFooterLinkSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterLinkProps>();
defineSlots<SiteFooterLinkSlots>();
</script>
