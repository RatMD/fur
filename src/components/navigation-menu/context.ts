import type { InjectionKey, ComputedRef } from 'vue';
import { inject } from 'vue';
export type MenuLayout = 'dropdown' | 'columns' | 'mega';
export const itemKey: InjectionKey<{
    id: string;
    open: ComputedRef<boolean>;
    layout: ComputedRef<MenuLayout>;
    toggle: () => void;
}> = Symbol('navigation-item');
export const triggerClasses =
    'rat-nav-trigger relative z-5 flex items-center gap-1 min-h-12 py-3 px-3.5 bg-transparent border-0 text-inherit text-[14px] font-[650] no-underline cursor-pointer transition-[color,opacity] duration-280 [&_.rat-nav-chevron]:transition-[rotate] [&_.rat-nav-chevron]:duration-280 [&[aria-expanded=true]_.rat-nav-chevron]:rotate-180 [&:is(:hover,:focus-visible,[aria-expanded=true],[aria-current])]:text-[color:var(--header-accent)] max-[1051px]:w-full max-[1051px]:justify-between max-[1051px]:px-0 max-[1051px]:text-[#202628] motion-reduce:transition-none motion-reduce:[&_.rat-nav-chevron]:transition-none';

/**
 * Read the surrounding disclosure state.
 * @returns The parent item's controls.
 * @throws Error When no item provides the controls.
 */
export function useItem() {
    const item = inject(itemKey);
    if (!item) {
        throw new Error('Wrap navigation triggers and content in NavigationMenuItem.');
    }
    return item;
}

export const dropdownHighlightClass = 'bg-[color:var(--header-highlight-surface,#e9eeeb)]';

export const dropdownLinkClasses = [
    'bg-white text-inherit no-underline text-[14px] font-semibold leading-[20px]',
    'transition-[background-color,color] duration-280 motion-reduce:transition-none',
    '[&:is(:hover,:focus-visible,[aria-current=page])]:bg-[color:var(--header-hover-surface,color-mix(in_srgb,var(--primary-on-light)_9%,white))]',
    '[&:is(:hover,:focus-visible,[aria-current=page])]:text-[color:var(--header-light-accent,var(--primary-on-light))]',
];

export const contentKey: InjectionKey<boolean> = Symbol('navigation-content');
