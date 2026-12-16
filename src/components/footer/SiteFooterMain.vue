<template>
    <div
        :class="
            cn(
                'rat-footer-main gap-6 pb-10',
                layout === 'grid'
                    ? 'grid items-start grid-cols-[minmax(0,1.5fr)_minmax(0,3fr)] gap-10 max-[768px]:grid-cols-1 max-[768px]:gap-7'
                    : layout === 'stack'
                      ? 'flex flex-col'
                      : 'flex flex-wrap items-center justify-between',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterMainProps = {
    class?: HTMLAttributes['class'];
    layout?: 'row' | 'grid' | 'stack';
};
export type SiteFooterMainSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteFooterMainProps>();
defineSlots<SiteFooterMainSlots>();
</script>
