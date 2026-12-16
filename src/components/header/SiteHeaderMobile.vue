<template>
    <div
        v-if="open"
        :id="id"
        :class="
            cn(
                'rat-mobile-menu min-[1051px]:hidden max-[1051px]:block max-[1051px]:absolute max-[1051px]:z-4',
                'max-[1051px]:top-[var(--header-height)] max-[1051px]:left-[var(--content-gutter)]',
                'max-[1051px]:right-[var(--content-gutter)]',
                'max-[1051px]:max-h-[calc(100dvh_-_var(--header-height)_-_24px)] max-[1051px]:overflow-y-auto',
                'max-[1051px]:overscroll-contain max-[1051px]:pt-3 max-[1051px]:pb-5.5 max-[1051px]:px-5.5',
                'max-[1051px]:bg-white max-[1051px]:text-[#202628] max-[1051px]:shadow-[7px_7px_#0003]',
                'max-[1051px]:[--header-accent:var(--header-light-accent)]',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteHeaderMobileProps = { class?: HTMLAttributes['class'] };

export type SiteHeaderMobileSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import { useHeader } from './useHeader';

const { mobileOpen: open, mobileId: id } = useHeader();
defineProps<SiteHeaderMobileProps>();
defineSlots<SiteHeaderMobileSlots>();
</script>
