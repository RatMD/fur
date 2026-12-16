<template>
    <article
        data-slot="card"
        :class="
            cn(
                'rat-card box-border [&_*]:box-border',
                '[--card-accent:var(--card-custom-accent,var(--accent-readable))]',
                '[--card-background:var(--card-custom-background,var(--surface))]',
                '[--card-foreground:var(--card-custom-foreground,var(--foreground))]',
                '[--card-muted:var(--card-custom-muted,var(--foreground-muted))]',
                '[--card-shadow:var(--card-custom-shadow,color-mix(in_srgb,var(--card-accent)_15%,transparent))]',
                'flex flex-col gap-6 min-w-0 p-[var(--card-padding,26px)] border border-solid',
                'border-[color:var(--card-border,var(--border))] bg-[color:var(--card-background)]',
                'text-[color:var(--card-foreground)] font-sans transition-[border-color,box-shadow]',
                'duration-200 hover:border-[color:var(--card-hover-border,var(--card-accent))]',
                'focus-within:border-[color:var(--card-hover-border,var(--card-accent))]',
                'motion-reduce:transition-none',
                variant === 'muted' &&
                    '[--card-background:var(--card-custom-background,var(--surface-muted))]',
                variant === 'ink' && [
                    '[--card-background:var(--card-custom-background,var(--color-rat-ink))]',
                    '[--card-foreground:var(--card-custom-foreground,#f2f5f2)]',
                    '[--card-muted:var(--card-custom-muted,#bac6c0)]',
                    '[--card-accent:var(--card-custom-accent,var(--color-brand-rat-secondary))]',
                    '[--card-border:#394648] [--card-hover-border:#657f80]',
                    '[--card-shadow:var(--card-custom-shadow,color-mix(in_srgb,var(--color-rat-ink)_20%,transparent))]',
                ],
                !['surface', 'muted', 'ink', 'custom'].includes(variant) && [
                    '[--card-background:var(--card-custom-background,var(--fur-fill))]',
                    '[--card-foreground:var(--card-custom-foreground,var(--fur-ink))]',
                    '[--card-muted:var(--card-custom-muted,var(--fur-ink))]',
                    '[--card-accent:var(--card-custom-accent,var(--fur-ink))]',
                    '[--card-border:var(--fur-border,color-mix(in_srgb,var(--card-background),var(--card-foreground)_18%))]',
                    '[--card-hover-border:var(--fur-border-hover,color-mix(in_srgb,var(--card-background),var(--card-foreground)_42%))]',
                    '[--card-shadow:var(--card-custom-shadow,color-mix(in_srgb,var(--card-background)_32%,transparent))]',
                ],
                shadow === 'always' &&
                    'shadow-[6px_6px_var(--card-shadow-blur)_var(--card-shadow)]',
                shadow !== 'none' && [
                    'hover:shadow-[7px_7px_var(--card-shadow-blur)_var(--card-shadow)]',
                    'focus-within:shadow-[7px_7px_var(--card-shadow-blur)_var(--card-shadow)]',
                ],
                $props.class,
            )
        "
        :data-variant="variant"
        :data-shadow="shadow"
        :style="{
            ...color(variant),
            '--card-custom-accent': colour,
            '--card-custom-background': background,
            '--card-custom-foreground': foreground,
            '--card-custom-muted': mutedColour,
            '--card-custom-shadow': shadowColour,
        }">
        <slot />
    </article>
</template>

<script lang="ts">
import type { CardShadow, CardVariant } from './types';
import type { HTMLAttributes, Slot } from 'vue';

export type CardProps = {
    class?: HTMLAttributes['class'];
    variant?: CardVariant;
    colour?: string;
    background?: string;
    foreground?: string;
    mutedColour?: string;
    shadowColour?: string;
    shadow?: CardShadow;
};

export type CardSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';

const color = useColor();

withDefaults(defineProps<CardProps>(), {
    variant: 'surface',
    shadow: 'always',
});
defineSlots<CardSlots>();
</script>
