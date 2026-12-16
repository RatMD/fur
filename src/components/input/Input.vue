<template>
    <input
        :class="cn(fieldVariants({ kind: 'input' }), $props.class)"
        :type="type"
        :value="modelValue"
        @input="update" />
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type InputProps<T extends string | number> = {
    class?: HTMLAttributes['class'];
    modelValue: T;
    type?: string;
    modelModifiers?: { number?: boolean };
};

export type InputEmits<T extends string | number> = { 'update:modelValue': [value: T] };
</script>

<script lang="ts" setup generic="T extends string | number">
import { cn } from '../../support/classNames';
import { fieldVariants } from './variants';

const props = withDefaults(defineProps<InputProps<T>>(), { type: 'text' });
const emit = defineEmits<InputEmits<T>>();

/**
 * Preserve the native v-model.number behaviour, including an empty numeric field.
 * @param event
 */
function update(event: Event): void {
    const input = event.target as HTMLInputElement;
    const numeric = props.type === 'number' || props.modelModifiers?.number;
    const value =
        numeric && input.value !== '' && !Number.isNaN(Number(input.value))
            ? Number(input.value)
            : input.value;
    emit('update:modelValue', value as T);
}
</script>
