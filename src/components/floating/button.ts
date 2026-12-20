import type { Slot, VNode } from 'vue';
import { cloneVNode, Comment, Fragment, h } from 'vue';

/**
 * Render a button or merge its attributes and listeners into the slotted trigger.
 * @param asChild Reuse the first slotted element.
 * @param slot Button content.
 * @param attrs Trigger attributes, ref and listeners.
 * @returns The button node or null for an empty child slot.
 */
export function renderButton(
    asChild: boolean | undefined,
    slot: Slot | undefined,
    attrs: Record<string, unknown>,
) {
    if (!asChild) {
        return h('button', { type: 'button', ...attrs }, slot?.());
    }
    let child = slot?.().find((node) => node.type !== Comment);
    // A forwarded default slot is wrapped in a Vue fragment.
    while (child?.type === Fragment && Array.isArray(child.children)) {
        child = (child.children as VNode[]).find((node) => node.type !== Comment);
    }
    if (!child) {
        return null;
    }
    const describedBy = child.props?.['aria-describedby'];
    if (describedBy) {
        attrs['aria-describedby'] = [describedBy, attrs['aria-describedby']]
            .filter(Boolean)
            .join(' ');
    }
    return cloneVNode(child, attrs, true);
}
