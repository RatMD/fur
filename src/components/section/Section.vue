<template>
    <!-- A native VNode avoids resolving a globally registered Section back to itself. -->
    <component
        :is="h(as)"
        :class="
            cn(
                'rat-section relative box-border font-sans [&_*]:box-border',
                'bg-[color:var(--section-background)] text-[color:var(--section-foreground)]',
                { 'has-container': container },
                variant === 'surface' &&
                    '[--section-background:var(--surface)] [--section-foreground:var(--foreground)]',
                variant === 'muted' &&
                    '[--section-background:var(--surface-muted)] [--section-foreground:var(--foreground)]',
                variant === 'ink' &&
                    '[--section-background:var(--color-rat-ink)] [--section-foreground:#f2f5f2]',
                !['surface', 'muted', 'ink'].includes(variant) &&
                    '[--section-background:var(--fur-fill)] [--section-foreground:var(--fur-ink)]',
                $props.class,
            )
        "
        :style="color(variant)"
        :data-variant="variant">
        <SectionEdge v-if="edgeTop" position="top" :outline="edgeOutline" />
        <div
            v-if="container"
            class="rat-section-container mx-auto w-[min(var(--content-width,1320px),calc(100%_-_2_*_var(--content-gutter,40px)))]">
            <slot />
        </div>
        <slot v-else />
        <SectionEdge v-if="edgeBottom" position="bottom" :outline="edgeOutline" />
    </component>
</template>

<script lang="ts">
import type { SectionVariant } from './types';
import type { HTMLAttributes, Slot } from 'vue';

export type SectionProps = {
    class?: HTMLAttributes['class'];
    as?: string;
    variant?: SectionVariant;
    container?: boolean;
    edgeTop?: boolean;
    edgeBottom?: boolean;
    edgeOutline?: boolean;
};

export type SectionSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { h } from 'vue';
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';
import SectionEdge from './SectionEdge.vue';

const color = useColor();

defineOptions({ name: 'Section' });

withDefaults(defineProps<SectionProps>(), {
    as: 'section',
    variant: 'surface',
    container: true,
});
defineSlots<SectionSlots>();
</script>
