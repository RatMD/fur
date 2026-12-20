import type { InjectionKey, Ref } from 'vue';
import { inject, provide, ref, useId } from 'vue';

export interface HeaderState {
    mobileId: string;
    megaId: Ref<string | null>;
    toggleMobile: () => void;
    active: Ref<string | null>;
    mobileOpen: Ref<boolean>;
    toggle: (id: string) => void;
    close: () => void;
}

export const headerKey: InjectionKey<HeaderState> = Symbol.for('@rat.md/fur/header');

/**
 * Create independent menu state for a header.
 * @returns The active menu, mobile menu state and controls.
 */
export function createHeaderState(): HeaderState {
    const mobileId = useId();
    const megaId = ref<string | null>(null);
    const active = ref<string | null>(null);
    const mobileOpen = ref(false);

    /**
     * Toggle a panel while keeping other panels closed.
     * @param id
     */
    function toggle(id: string): void {
        active.value = active.value === id ? null : id;
    }

    /**
     * Dismiss every open panel without changing the route.
     */
    function close(): void {
        active.value = null;
        mobileOpen.value = false;
    }

    /**
     * Toggle the mobile panel and dismiss any open dropdown.
     */
    function toggleMobile() {
        active.value = null;
        mobileOpen.value = !mobileOpen.value;
    }
    return { mobileId, megaId, toggleMobile, active, mobileOpen, toggle, close };
}

/**
 * Share menu state with child components.
 * @returns The new header state.
 */
export function provideHeader(): HeaderState {
    const state = createHeaderState();
    provide(headerKey, state);
    return state;
}

/**
 * Read the nearest header state or create one for a standalone menu.
 * @returns The shared or local header state.
 */
export function useHeader(): HeaderState {
    return inject(headerKey, createHeaderState, true);
}
