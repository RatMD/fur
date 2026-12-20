<template>
    <div class="rat-accordion-root" :data-variant="variant" @keydown="navigate">
        <slot />
    </div>
</template>

<script lang="ts">
import type { AccordionValue, AccordionVariant } from './context';
import type { Slot } from 'vue';

export type AccordionRootProps = {
    type?: 'single' | 'multiple';
    variant?: AccordionVariant;
    modelValue?: AccordionValue;
    defaultValue?: AccordionValue;
    collapsible?: boolean;
    disabled?: boolean;
};
export type AccordionRootSlots = { default?: Slot };
export type AccordionRootEmits = { 'update:modelValue': [value: AccordionValue] };
</script>

<script lang="ts" setup>
import { computed, provide, ref } from 'vue';
import { rootKey } from './context';

const props = withDefaults(defineProps<AccordionRootProps>(), {
    type: 'single',
    collapsible: true,
});
const emit = defineEmits<AccordionRootEmits>();
defineSlots<AccordionRootSlots>();
const local = ref(props.defaultValue);
const selected = computed(() => props.modelValue ?? local.value);

/**
 * Check whether an accordion item is expanded.
 * @param value Item identifier.
 * @returns Whether the current selection includes the item.
 */
function isOpen(value: string) {
    return Array.isArray(selected.value)
        ? selected.value.includes(value)
        : selected.value === value;
}

/**
 * Update the accordion selection and notify its parent.
 * @param value Item identifier.
 */
function toggle(value: string) {
    const open = isOpen(value);
    if (props.type === 'multiple') {
        const values = Array.isArray(selected.value) ? selected.value : [];
        local.value = open ? values.filter((key) => key !== value) : [...values, value];
    } else {
        if (open && !props.collapsible) {
            return;
        }
        local.value = open ? '' : value;
    }
    emit('update:modelValue', local.value);
}

provide(rootKey, { disabled: computed(() => props.disabled), isOpen, toggle });

/**
 * Move focus between enabled triggers in this accordion.
 * @param event Keyboard input from the current trigger.
 */
function navigate(event: KeyboardEvent) {
    const root = event.currentTarget as HTMLElement;
    const target = event.target as HTMLElement;
    if (
        !target.matches('.rat-accordion-trigger') ||
        target.closest('.rat-accordion-root') !== root
    ) {
        return;
    }
    const triggers = Array.from(
        root.querySelectorAll<HTMLButtonElement>('.rat-accordion-trigger:enabled'),
    ).filter((button) => button.closest('.rat-accordion-root') === root);
    const index = triggers.indexOf(target as HTMLButtonElement);
    const count = triggers.length;
    const next: Record<string, number> = {
        Home: 0,
        End: count - 1,
        ArrowUp: (index + count - 1) % count,
        ArrowDown: (index + 1) % count,
    };
    if (Object.hasOwn(next, event.key)) {
        event.preventDefault();
        triggers[next[event.key]].focus();
    }
}
</script>
