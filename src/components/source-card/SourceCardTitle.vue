<template>
    <span
        data-slot="source-card-title"
        :class="
            cn(
                'title wrap-anywhere min-w-0 inline-flex items-center gap-2.5 font-normal leading-[1.3] [&_svg]:shrink-0',
                $props.class,
            )
        ">
        <slot />
    </span>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceCardTitleProps = {
    class?: HTMLAttributes['class'];
};

export type SourceCardTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SourceCardTitleProps>();

defineSlots<SourceCardTitleSlots>();
</script>
