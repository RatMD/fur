import type { Variant } from '../../colors';
import { cva } from 'class-variance-authority';
import { paletteClasses, solidStates } from '../../colors';
export const badgeVariants = cva(
    'rat-badge inline-flex items-center align-middle gap-[0.45em] px-[0.65em] py-[0.35em] whitespace-nowrap font-sans font-bold [--fur-hover:color-mix(in_srgb,var(--fur-fill),var(--fur-ink)_12%)]',
    {
        variants: {
            variant: paletteClasses as Record<Variant, string>,
            size: {
                sm: 'text-[10px] leading-[1.35]',
                md: 'text-xs leading-[1.35]',
                lg: 'text-sm leading-[1.35]',
            },
            soft: {
                true: 'soft text-[color-mix(in_srgb,var(--fur-fill),var(--foreground)_60%)] bg-[color-mix(in_srgb,var(--fur-fill)_14%,var(--surface))]',
                false: 'outline-1 -outline-offset-1 outline-[color:var(--fur-border,transparent)] bg-[color:var(--fur-fill)] text-[color:var(--fur-ink)]',
            },
            link: {
                true: [
                    'no-underline motion-safe:transition-[background-color,color,outline-color,box-shadow] motion-safe:duration-200 motion-safe:ease-in-out',
                    // Keep the hit area still and fade the same shadow in both directions.
                    '[--badge-shadow:color-mix(in_srgb,var(--foreground)_22%,transparent)]',
                    'shadow-[2px_2px_0_transparent] hover:shadow-[2px_2px_0_var(--badge-shadow)] focus-visible:shadow-[2px_2px_0_var(--badge-shadow)]',
                ],
            },
        },
        compoundVariants: [
            { variant: 'primary', class: '[--fur-hover:var(--color-primary-hover)]' },
            { variant: 'secondary', class: '[--fur-hover:var(--color-secondary-hover)]' },
            {
                link: true,
                soft: false,
                class:
                    solidStates +
                    ' hover:outline-[color:var(--fur-border-hover,transparent)] focus-visible:outline-[color:var(--fur-border-hover,transparent)] active:outline-[color:var(--fur-border-active,transparent)] active:bg-[color:var(--fur-active,var(--fur-hover))] hover:bg-[color:var(--fur-hover)] focus-visible:bg-[color:var(--fur-hover)]',
            },
            {
                link: true,
                soft: true,
                class: 'hover:bg-[color-mix(in_srgb,var(--fur-fill)_26%,var(--surface))] focus-visible:bg-[color-mix(in_srgb,var(--fur-fill)_26%,var(--surface))]',
            },
        ],
        defaultVariants: { variant: 'primary', size: 'md', soft: false },
    },
);
