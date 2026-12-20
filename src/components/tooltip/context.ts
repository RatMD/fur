import type { InjectionKey } from 'vue';
import { inject } from 'vue';
export const delayKey: InjectionKey<() => number> = Symbol('TooltipProvider');
export const tooltipKey: InjectionKey<{
    show: (event: PointerEvent | FocusEvent) => void;
    leave: () => void;
    press: () => void;
    release: () => void;
    cancel: () => void;
    blur: () => void;
    close: () => void;
    target: () => HTMLElement | undefined;
}> = Symbol('Tooltip');

/**
 * Read the interaction handlers for this tooltip.
 * @returns The event handlers and target resolver.
 * @throws Error If the tooltip root is missing.
 */
export function useTooltip() {
    const value = inject(tooltipKey);
    if (!value) {
        throw new Error('Missing TooltipRoot');
    }
    return value;
}
