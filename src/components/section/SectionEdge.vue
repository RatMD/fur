<template>
    <span
        :class="
            cn(
                'rat-section-edge absolute inset-x-0 pointer-events-none h-[var(--section-edge-height,56px)]',
                '[clip-path:var(--section-edge-shape)] bg-[color:var(--section-background,var(--surface))]',
                [`is-${position}`, { 'has-outline': outline }],
                position === 'top' && 'bottom-[calc(100%_-_1px)]',
                position === 'bottom' && 'top-[calc(100%_-_1px)] rotate-180',
                outline && 'bg-[color:var(--section-outline,var(--border))]',
                $props.class,
            )
        "
        aria-hidden="true">
        <i
            class="absolute inset-x-0 top-px -bottom-px bg-[color:var(--section-background,var(--surface))] [clip-path:var(--section-edge-shape)]"
            v-if="outline" />
    </span>
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type SectionEdgeProps = {
    class?: HTMLAttributes['class'];
    position?: 'top' | 'bottom';
    outline?: boolean;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<SectionEdgeProps>(), {
    position: 'top',
    outline: false,
});
</script>
