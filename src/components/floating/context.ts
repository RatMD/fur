import type { ComponentPublicInstance, InjectionKey, Ref } from 'vue';
import { computed, inject, provide, ref, shallowRef, useId, watch } from 'vue';

type RootProps = { open?: boolean; defaultOpen?: boolean; disabled?: boolean };
type Kind = 'tooltip' | 'popover';
const keys: Record<Kind, InjectionKey<ReturnType<typeof createLayer>>> = {
    tooltip: Symbol('TooltipRoot'),
    popover: Symbol('PopoverRoot'),
};

/**
 * Track visibility and the anchor for one floating layer.
 * @param props Controlled or initial state.
 * @param change Notify the parent of visibility changes.
 * @returns Reactive layer state and actions.
 */
function createLayer(props: RootProps, change: (value: boolean) => void) {
    const local = ref(props.defaultOpen ?? false);
    const open = computed(() => !props.disabled && (props.open ?? local.value));
    const anchor = shallowRef<HTMLElement>();

    /**
     * Resolve the trigger element from its Vue template ref.
     * @param instance Native element, component instance or null on unmount.
     */
    function setAnchor(instance: Element | ComponentPublicInstance | null) {
        const node = instance && '$el' in instance ? instance.$el : instance;
        anchor.value = node instanceof HTMLElement ? node : undefined;
    }

    /**
     * Request a visibility change unless the layer is disabled or already in that state.
     * @param value Requested visibility.
     */
    function setOpen(value: boolean) {
        if ((value && props.disabled) || open.value === value) {
            return;
        }
        local.value = value;
        change(value);
    }
    watch(
        () => props.disabled,
        (disabled) => {
            if (disabled) {
                local.value = false;
            }
        },
    );
    return {
        id: useId(),
        open,
        anchor,
        setAnchor,
        setOpen,
        disabled: computed(() => props.disabled),
    };
}

/**
 * Share a floating layer with its descendants.
 * @param kind Context to provide.
 * @param props Visibility settings.
 * @param change Notify the parent when visibility changes.
 * @returns The provided layer.
 */
export function provideLayer(kind: Kind, props: RootProps, change: (value: boolean) => void) {
    const layer = createLayer(props, change);
    provide(keys[kind], layer);
    return layer;
}

/**
 * Read the nearest matching floating layer.
 * @param kind Context to look up.
 * @returns The parent layer.
 * @throws Error If the matching root is missing.
 */
export function useLayer(kind: Kind) {
    const layer = inject(keys[kind]);
    if (!layer) {
        throw new Error('Missing ' + kind + ' root');
    }
    return layer;
}

export const arrowKey: InjectionKey<Ref<Record<string, string>>> = Symbol('FloatingArrow');
