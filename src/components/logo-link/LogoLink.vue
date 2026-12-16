<template>
    <a
        :class="
            cn(
                'logo-link inline-flex items-center gap-3 text-inherit no-underline font-sans font-normal',
                'text-[28px] leading-[1.1] tracking-[-0.8px] whitespace-nowrap',
                '[&_.rat-brand-name]:transition-[color] [&_.rat-brand-name]:duration-180',
                '[&_.rat-brand-name-strong]:transition-[color] [&_.rat-brand-name-strong]:duration-180',
                { rat },
                rat && [
                    'font-extrabold text-[27px] leading-[1.1] tracking-[-1.5px]',
                    '[&_.mark]:text-[color:var(--mark,var(--logo-rat-accent))] [&_span.mark]:w-10.5',
                    '[&_span.mark]:h-10.5',
                    '[&:is(:hover,:focus-visible)_.mark]:text-[color:var(--hover-mark,currentColor)]',
                    '[&:is(:hover,:focus-visible)_.rat-brand-name]:text-[color:var(--accent,var(--logo-rat-accent))]',
                ],
                !rat && [
                    '[&:is(:hover,:focus-visible)_.mark]:text-[color:var(--accent,var(--logo-pytes-accent))]',
                    '[&:is(:hover,:focus-visible)_.rat-brand-name-strong]:text-[color:var(--accent,var(--logo-pytes-accent))]',
                ],
                $props.class,
            )
        "
        :href="href ?? (rat ? 'https://rat.md/' : 'https://www.pytes.net/')"
        :style="{ '--accent': hoverColour, '--mark': colour, '--hover-mark': logoHoverColour }">
        <span
            v-if="src"
            class="mark shrink-0 text-[color:var(--mark,currentColor)] bg-current w-13 h-13 transition-[color] duration-180"
            :style="{
                width: size ? size + 'px' : undefined,
                height: size ? size + 'px' : undefined,
                mask: 'url(' + src + ') center / contain no-repeat',
            }"
            aria-hidden="true" />
        <Logo
            v-else
            class="mark shrink-0 text-[color:var(--mark,currentColor)] transition-[color] duration-180"
            :variant="rat ? 'rat' : 'pytes'"
            :size="size ?? (rat ? 42 : 52)" />
        <span>
            <small
                class="block font-mono font-normal text-[10px] leading-[1.35] uppercase tracking-[1.3px] opacity-80"
                v-if="variant === 'pytes-initiative'">
                {{ eyebrow ?? 'An initiative by' }}
            </small>
            <BrandName
                :label="label ?? (rat ? 'rat.md' : 'pytesNET')"
                :parts="parts ?? (rat || label ? undefined : pytes)" />
        </span>
    </a>
</template>

<script lang="ts">
import type { BrandNamePart } from './types';
import type { HTMLAttributes } from 'vue';

export type LogoLinkProps = {
    class?: HTMLAttributes['class'];
    variant?: 'rat' | 'pytes' | 'pytes-initiative';
    href?: string;
    size?: number;
    colour?: string;
    hoverColour?: string;
    logoHoverColour?: string;
    src?: string;
    label?: string;
    parts?: BrandNamePart[];
    eyebrow?: string;
};
</script>

<script lang="ts" setup>
import { computed } from 'vue';
import { cn } from '../../support/classNames';
import Logo from '../logo/Logo.vue';
import BrandName from './BrandName.vue';

const props = withDefaults(defineProps<LogoLinkProps>(), { variant: 'rat' });
const rat = computed(() => props.variant === 'rat');
const pytes: BrandNamePart[] = [
    { text: 'pytes', weight: 'strong' },
    { text: 'NET', weight: 'light' },
];
</script>
