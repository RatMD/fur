import type { InjectionKey } from 'vue';
import { inject } from 'vue';

// Keep each utility literal so Tailwind can discover every palette at build time.
export const paletteClasses = {
    primary: '[--fur-fill:var(--color-primary)] [--fur-ink:var(--color-on-primary)]',
    secondary: '[--fur-fill:var(--color-secondary)] [--fur-ink:var(--color-on-secondary)]',
    success: '[--fur-fill:var(--color-success)] [--fur-ink:var(--color-on-success)]',
    warning: '[--fur-fill:var(--color-warning)] [--fur-ink:var(--color-on-warning)]',
    danger: '[--fur-fill:var(--color-danger)] [--fur-ink:var(--color-on-danger)]',
    info: '[--fur-fill:var(--color-info)] [--fur-ink:var(--color-on-info)]',
    light: '[--fur-fill:var(--color-light)] [--fur-ink:var(--color-on-light)]',
    dark: '[--fur-fill:var(--color-dark)] [--fur-ink:var(--color-on-dark)]',
    default: '[--fur-fill:var(--color-default)] [--fur-ink:var(--color-on-default)]',
    invert: '[--fur-fill:var(--color-invert)] [--fur-ink:var(--color-on-invert)]',
} as const;

export type DefaultVariant = keyof typeof paletteClasses;
export type Variant = DefaultVariant | (string & Record<never, never>);
export const variants = Object.keys(paletteClasses) as readonly Variant[];

export const brands = [
    'brand-rat-primary',
    'brand-rat-secondary',
    'brand-rat-ink',
    'brand-pytes-primary',
    'brand-pytes-secondary',
    'brand-pytes-ink',
] as const;

export type BrandColor = (typeof brands)[number];

export interface FurColor {
    foreground?: string;
    foregroundHover?: string;
    foregroundActive?: string;
    background?: string;
    backgroundHover?: string;
    backgroundActive?: string;
    border?: string;
    borderHover?: string;
    borderActive?: string;
}

export type FurColors = Partial<Record<Variant, string | FurColor>>;

export interface ColorOptions {
    brand?: 'rat' | 'pytes';
    colors?: FurColors;
    extendColors?: boolean;
}

/**
 * Get the Tailwind classes for a built-in variant.
 * @param name
 * @returns Classes for the base and hover colors, or undefined for a custom variant.
 */
export function toneClasses(name: string) {
    if (!Object.hasOwn(paletteClasses, name)) {
        return;
    }
    return [
        paletteClasses[name as DefaultVariant],
        name === 'primary'
            ? '[--fur-hover:var(--color-primary-hover)]'
            : name === 'secondary'
              ? '[--fur-hover:var(--color-secondary-hover)]'
              : '[--fur-hover:color-mix(in_srgb,var(--fur-fill),var(--fur-ink)_12%)]',
    ];
}

export const solidStates =
    'hover:text-[color:var(--fur-ink-hover,var(--fur-ink))] focus-visible:text-[color:var(--fur-ink-hover,var(--fur-ink))] active:text-[color:var(--fur-ink-active,var(--fur-ink))]';

const channels = ['foreground', 'background', 'border'] as const;

/**
 * Expand a color or CSS prefix into individual color settings.
 * @param color A CSS color, a prefix starting with -- or a set of state values.
 * @returns The settings for one variant.
 */
function normalizeColor(color: string | FurColor): FurColor {
    if (typeof color !== 'string') {
        return color;
    }
    if (!color.startsWith('--')) {
        return { background: color };
    }
    const result: FurColor = {};
    for (const channel of channels) {
        result[channel] = color + '-' + channel;
        result[`${channel}Hover`] = color + '-' + channel + '-hover';
        result[`${channel}Active`] = color + '-' + channel + '-active';
    }
    return result;
}

/**
 * Turn a CSS variable name into a var() expression and keep literal colors as written.
 * @param value
 * @param fallback Used when the value or CSS variable is missing.
 * @returns A CSS value.
 */
function resolve(value: string | undefined, fallback: string): string {
    if (!value) {
        return fallback;
    }
    return value.startsWith('--') ? `var(${value}, ${fallback})` : value;
}

/**
 * Build the CSS variables for a component so it follows the nearest theme.
 * @param name Variant name.
 * @param color Settings for this variant.
 * @param builtin Whether the variant uses the default theme as a fallback.
 * @returns CSS variables for the base, hover and active states.
 */
function colorStyle(name: string, color: FurColor, builtin: boolean) {
    const background = builtin ? `var(--color-${name})` : 'var(--surface)';
    const foreground = builtin ? `var(--color-on-${name})` : 'var(--foreground)';
    const hover =
        builtin && !color.background && (name === 'primary' || name === 'secondary')
            ? `var(--color-${name}-hover)`
            : 'var(--fur-fill)';
    return {
        '--fur-tint':
            color.background || !builtin
                ? 'color-mix(in srgb, var(--fur-fill), var(--foreground) 34%)'
                : 'initial',
        '--fur-fill': resolve(color.background, background),
        '--fur-ink': resolve(color.foreground, foreground),
        '--fur-hover': resolve(color.backgroundHover, hover),
        '--fur-active': resolve(color.backgroundActive, 'var(--fur-hover)'),
        '--fur-ink-hover': resolve(color.foregroundHover, 'var(--fur-ink)'),
        '--fur-ink-active': resolve(color.foregroundActive, 'var(--fur-ink-hover)'),
        '--fur-border': resolve(color.border, 'initial'),
        '--fur-border-hover': resolve(color.borderHover, 'var(--fur-border)'),
        '--fur-border-active': resolve(color.borderActive, 'var(--fur-border-hover)'),
    };
}

/**
 * Combine brand defaults and app colors into a palette.
 * @param options Color settings passed to createFur.
 * @returns A map from variant names to component styles.
 * @throws Error If the palette is empty or a variant name is invalid.
 */
export function createPalette(options: ColorOptions) {
    const { colors = {}, extendColors = true, brand } = options;
    const palette = new Map<string, ReturnType<typeof colorStyle>>();
    const names = new Set([...(extendColors ? variants : []), ...Object.keys(colors)]);
    if (!names.size) {
        throw new Error('Provide at least one color when extendColors is false.');
    }
    for (const name of names) {
        if (!/^[a-zA-Z][\w-]*$/.test(name)) {
            throw new Error('Invalid Fur color name: ' + name);
        }
        const builtin = extendColors && variants.includes(name);
        const custom = Object.hasOwn(colors, name) ? colors[name] : undefined;
        const accent = name === 'primary' || name === 'secondary';
        const preset: FurColor = {};
        if (brand && accent && extendColors) {
            preset.background = '--color-brand-' + brand + '-' + name;
            preset.foreground = '--color-brand-' + brand + '-ink';
            preset.backgroundHover = '--color-brand-' + brand + '-' + name + '-hover';
            preset.backgroundActive = '--color-brand-' + brand + '-' + name + '-active';
        }
        if (builtin && !accent && !custom) {
            preset.backgroundHover = 'color-mix(in srgb, var(--fur-fill), var(--fur-ink) 12%)';
        }
        const overrides = custom ? normalizeColor(custom) : {};
        if (overrides.background) {
            delete preset.backgroundHover;
            delete preset.backgroundActive;
        }
        const color = { ...preset, ...overrides };
        palette.set(name, colorStyle(name, color, builtin));
    }
    return palette;
}

const defaults = createPalette({});
export const paletteKey: InjectionKey<typeof defaults> = Symbol.for('@rat.md/fur/colors');

/**
 * Read the palette for the current Vue app during setup.
 * @returns A function that looks up styles by variant name.
 */
export function useColor() {
    const palette = inject(paletteKey, defaults);
    const fallback = palette.get('primary') ?? palette.values().next().value!;

    /**
     * Look up the styles for one variant.
     * @param name
     * @returns The matching styles, falling back to primary or the first available color.
     */
    function color(name: Variant) {
        return palette.get(name) ?? fallback;
    }

    return color;
}
