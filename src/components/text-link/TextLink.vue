<template>
    <a
        :class="
            cn(
                'rat-text-link text-[color:var(--foreground)] pb-[3px] no-underline',
                '[background-image:linear-gradient(90deg,var(--link-accent,var(--accent-readable))_0_47%,transparent_47%_53%,var(--link-accent,var(--accent-readable))_53%_100%)]',
                '[background-size:240%_1px] bg-no-repeat [background-position:100%_calc(100%_-_0.04em)]',
                'box-decoration-clone transition-[color] duration-250',
                'hover:text-[color-mix(in_srgb,var(--link-accent,var(--accent-readable)),var(--foreground)_35%)]',
                'hover:animate-[rat-link-sweep_0.65s_cubic-bezier(0.22,0.7,0.25,1)_both]',
                'focus-visible:text-[color-mix(in_srgb,var(--link-accent,var(--accent-readable)),var(--foreground)_35%)]',
                'focus-visible:animate-[rat-link-sweep_0.65s_cubic-bezier(0.22,0.7,0.25,1)_both]',
                'motion-reduce:hover:animate-none motion-reduce:hover:transition-none',
                'motion-reduce:focus-visible:animate-none motion-reduce:focus-visible:transition-none',
                $props.class,
            )
        "
        :href="href"
        :style="{
            '--link-accent':
                colour ??
                (variant
                    ? variant.startsWith('brand-')
                        ? 'var(--color-' + variant + ')'
                        : color(variant)['--fur-fill']
                    : undefined),
        }">
        <slot />
    </a>
</template>

<script lang="ts">
import type { BrandColor, Variant } from '../../colors';
import type { HTMLAttributes, Slot } from 'vue';

export type TextLinkProps = {
    class?: HTMLAttributes['class'];
    href: string;
    variant?: Variant | BrandColor;
    colour?: string;
};

export type TextLinkSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';

const color = useColor();

defineProps<TextLinkProps>();
defineSlots<TextLinkSlots>();
</script>
