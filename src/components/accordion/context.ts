import type { InjectionKey, ComputedRef } from 'vue';
import { inject } from 'vue';

export type AccordionValue = string | string[];
export type AccordionVariant = 'plain' | 'panel';

export const rootKey: InjectionKey<{
    disabled: ComputedRef<boolean>;
    isOpen: (value: string) => boolean;
    toggle: (value: string) => void;
}> = Symbol('AccordionRoot');

export const itemKey: InjectionKey<{
    id: string;
    open: ComputedRef<boolean>;
    disabled: ComputedRef<boolean>;
    toggle: () => void;
}> = Symbol('AccordionItem');

/**
 * Read the enclosing accordion item.
 * @returns The item identifier, state and toggle action.
 * @throws Error If there is no parent item.
 */
export function useItem() {
    const item = inject(itemKey);
    if (!item) {
        throw new Error('AccordionTrigger and AccordionContent require an AccordionItem.');
    }
    return item;
}
