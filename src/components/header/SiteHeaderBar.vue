<template>
    <div
        :class="
            cn(
                'rat-header-inner flex items-center w-[min(var(--content-width),calc(100%_-_2_*_var(--content-gutter)))] mx-auto',
                !unstyled &&
                    'gap-[var(--header-action-gap,12px)] h-[var(--header-height)] pl-[clamp(260px,calc(var(--rat-logo-width)_-_max(var(--content-gutter),(100vw_-_var(--content-width))_/_2)),420px)] [&_>_.rat-project-trigger]:z-5 max-[1151px]:gap-[var(--header-action-gap,12px)] max-[1151px]:pl-[250px] max-[1051px]:pl-[265px] max-[768px]:pt-0 max-[768px]:pb-2 max-[768px]:px-0 max-[768px]:items-end! max-[768px]:gap-2',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteHeaderBarProps = { class?: HTMLAttributes['class']; unstyled?: boolean };
export type SiteHeaderBarSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteHeaderBarProps>();
defineSlots<SiteHeaderBarSlots>();
</script>
