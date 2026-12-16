<template>
    <figure
        :class="
            cn(
                'rat-source-card [--browser-bg:var(--surface)] [--browser-text:var(--foreground)]',
                '[--browser-divider:var(--border)] [--browser-muted:var(--foreground-muted)] mt-0 mb-[9px] ml-0',
                'mr-[9px] min-w-0 border border-solid border-[color:var(--border)] bg-[color:var(--browser-bg)]',
                'text-[color:var(--browser-text)]',
                'shadow-[8px_8px_0_color-mix(in_srgb,var(--foreground)_9%,transparent)] font-mono font-normal',
                'text-[12px] leading-[1.6] dark:[--browser-bg:#202628] dark:shadow-[8px_8px_0_#0004]',
                $props.class,
            )
        ">
        <slot />
    </figure>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceCardProps = {
    class?: HTMLAttributes['class'];
};

export type SourceCardSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SourceCardProps>();

defineSlots<SourceCardSlots>();
</script>
