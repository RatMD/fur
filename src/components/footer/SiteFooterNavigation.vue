<template>
    <nav
        :class="
            cn(
                layout === 'inline'
                    ? 'flex flex-wrap items-center gap-5'
                    : 'grid grid-cols-[repeat(var(--footer-columns),minmax(0,1fr))] gap-10 max-[768px]:grid-cols-[repeat(min(2,var(--footer-columns)),minmax(0,1fr))] max-[768px]:gap-7',
                $props.class,
            )
        "
        :style="{ '--footer-columns': Math.max(1, columns) }">
        <slot />
    </nav>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterNavigationProps = {
    class?: HTMLAttributes['class'];
    layout?: 'grid' | 'inline';
    columns?: number;
};
export type SiteFooterNavigationSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineSlots<SiteFooterNavigationSlots>();
withDefaults(defineProps<SiteFooterNavigationProps>(), { columns: 3 });
</script>
