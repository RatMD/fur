<template>
    <component :is="h(as)" :class="cn('rat-tabs min-w-0 font-sans', $props.class)">
        <slot :value="active" />
    </component>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TabsProps = {
    class?: HTMLAttributes['class'];
    as?: 'div' | 'section';
    modelValue?: string;
    defaultValue?: string;
    unmountOnHide?: boolean;
    activationMode?: 'automatic' | 'manual';
};
export type TabsEmits = { 'update:modelValue': [value: string] };
export type TabsSlots = { default?: Slot<{ value: string | undefined }> };
</script>

<script lang="ts" setup>
import { computed, h, provide, ref, useId } from 'vue';
import { cn } from '../../support/classNames';
import { tabsKey } from './context';
const props = withDefaults(defineProps<TabsProps>(), {
    as: 'div',
    unmountOnHide: true,
    activationMode: 'automatic',
});
const emit = defineEmits<TabsEmits>();
defineSlots<TabsSlots>();

const local = ref(props.defaultValue);
const active = computed(() => props.modelValue ?? local.value);

/**
 * Update the local selection or ask the parent to update its model.
 * @param value
 */
function select(value: string) {
    if (active.value === value) {
        return;
    }
    local.value = value;
    emit('update:modelValue', value);
}

provide(tabsKey, {
    id: useId(),
    active,
    select,
    automatic: computed(() => props.activationMode === 'automatic'),
    unmountOnHide: computed(() => props.unmountOnHide),
});
</script>
