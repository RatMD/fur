<template>
    <a
        :href="href"
        :data-highlight="highlight || undefined"
        :class="
            cn(
                nested
                    ? layout === 'mega'
                        ? 'relative flex items-center gap-2 px-4 py-3 text-inherit no-underline hover:bg-black/5 focus-visible:bg-black/5'
                        : [
                              'relative flex items-center gap-2 py-3.5 px-5.5',
                              dropdownLinkClasses,
                              highlight && dropdownHighlightClass,
                          ]
                    : triggerClasses,
                $props.class,
            )
        "
        @click="close">
        <slot />
    </a>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type NavigationMenuLinkProps = {
    class?: HTMLAttributes['class'];
    href: string;
    highlight?: boolean;
};
export type NavigationMenuLinkSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { inject } from 'vue';
import { cn } from '../../support/classNames';
import { useHeader } from '../header/useHeader';
import {
    triggerClasses,
    contentKey,
    dropdownLinkClasses,
    dropdownHighlightClass,
    useItem,
} from './context';
defineProps<NavigationMenuLinkProps>();
defineSlots<NavigationMenuLinkSlots>();
const nested = inject(contentKey, false);
const layout = nested ? useItem().layout : undefined;
const { close } = useHeader();
</script>
