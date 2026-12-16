import type { Variant } from '../../colors';
import type { ButtonVariant } from './types';
import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';
import { toneClasses, solidStates } from '../../colors';

const sizes = cva(
    'button relative inline-flex box-border items-center justify-center gap-2.5 rounded-none border border-solid border-transparent font-sans text-sm leading-[1.4] font-[750] no-underline cursor-pointer transition-[background-color,color,border-color,translate] duration-160 motion-reduce:transition-none',
    {
        variants: {
            size: {
                sm: 'min-h-9 px-4 py-[7px]',
                md: 'min-h-11 px-5 py-[11px]',
                lg: 'min-h-13 px-6 py-[15px] text-base leading-[1.4]',
            },
            iconOnly: { true: 'icon-only shrink-0 p-0' },
            compactOnMobile: {
                true: 'compact-mobile max-md:size-11 max-md:p-0 max-md:[&_.caption]:hidden max-md:[&_small]:hidden',
            },
            blocked: {
                true: 'pointer-events-none cursor-not-allowed opacity-[.58]',
                false: 'motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5',
            },
        },
        compoundVariants: [
            { iconOnly: true, size: 'sm', class: 'size-9' },
            { iconOnly: true, size: 'md', class: 'size-11' },
            { iconOnly: true, size: 'lg', class: 'size-13' },
        ],
    },
);
const transparent =
    'bg-transparent text-inherit hover:bg-current/10 focus-visible:bg-current/10 hover:text-[color:var(--button-hover,inherit)] focus-visible:text-[color:var(--button-hover,inherit)]';
const outline = transparent + ' border-current/45';
const solid =
    solidStates +
    ' border-[color:var(--fur-border,transparent)] hover:border-[color:var(--fur-border-hover,transparent)] focus-visible:border-[color:var(--fur-border-hover,transparent)] active:border-[color:var(--fur-border-active,transparent)] active:bg-[color:var(--button-colour,var(--fur-active,var(--fur-hover)))] bg-[color:var(--fill)] text-[color:var(--fur-ink)] hover:bg-[color:var(--button-colour,var(--fur-hover))] focus-visible:bg-[color:var(--button-colour,var(--fur-hover))]';
const soft =
    'is-soft bg-[color:var(--soft)]/10 text-[color:var(--soft)] hover:bg-[color:var(--soft)]/20 focus-visible:bg-[color:var(--soft)]/20 [--soft:var(--button-colour,var(--tint))]';

/**
 * Map a light button style to its base color.
 * @param name
 * @returns The variant used for the palette lookup.
 */
export function buttonColor(name: ButtonVariant): Variant {
    return name === 'primary-light' ? 'primary' : name === 'secondary-light' ? 'secondary' : name;
}

/**
 * Build the classes for a button’s size, color and state.
 * @param props
 * @returns The button class string.
 */
export function buttonVariants(
    props: {
        size?: 'sm' | 'md' | 'lg' | 'default';
        variant?: ButtonVariant;
        soft?: boolean;
        iconOnly?: boolean;
        compactOnMobile?: boolean;
        blocked?: boolean;
    } = {},
) {
    const { variant = 'primary', size = 'md', blocked = false } = props;
    const tint =
        variant === 'primary' || variant === 'primary-light'
            ? '[--tint:var(--fur-tint,var(--primary-on-light))]'
            : variant === 'secondary' || variant === 'secondary-light'
              ? '[--tint:var(--fur-tint,var(--secondary-on-light))]'
              : '[--tint:color-mix(in_srgb,var(--fill),var(--foreground)_34%)]';
    return clsx(
        toneClasses(buttonColor(variant)),
        sizes({ ...props, blocked, size: size === 'default' ? 'md' : size }),
        '[--fill:var(--button-colour,var(--fur-fill))] aria-busy:[&_svg:not(.spinner)]:hidden',
        variant === 'ghost'
            ? transparent
            : variant === 'outline' || variant === 'light-outline'
              ? outline
              : props.soft || buttonColor(variant) !== variant
                ? [
                      soft,
                      tint,
                      'dark:[--tint:color-mix(in_srgb,var(--fill),white_25%)]',
                      (variant === 'light' || variant === 'default') &&
                          '[--soft:var(--button-colour,var(--foreground-muted))]',
                  ]
                : solid,
    );
}
