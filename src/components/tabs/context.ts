import type { ComputedRef, InjectionKey } from 'vue';
import { inject } from 'vue';

interface TabsContext {
    id: string;
    active: ComputedRef<string | undefined>;
    unmountOnHide: ComputedRef<boolean>;
    automatic: ComputedRef<boolean>;
    select: (value: string) => void;
}

export const tabsKey: InjectionKey<TabsContext> = Symbol.for('@rat.md/fur/tabs');

/**
 * Read the nearest tab group so nested lists stay independent.
 * @returns The group's selection and keyboard settings.
 * @throws Error If the component is outside Tabs.
 */
export function useTabs() {
    const group = inject(tabsKey);
    if (!group) {
        throw new Error('Place tab controls and panels inside Tabs.');
    }
    return group;
}
