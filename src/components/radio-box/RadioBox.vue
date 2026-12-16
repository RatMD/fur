<template>
    <label :style="color(variant)" :class="cn(choiceLabel, $props.class)">
        <input
            :class="cn(choiceInput, inputClass)"
            v-bind="$attrs"
            type="radio"
            :value="value"
            v-model="model" />
        <span
            :class="cn(indicatorVariants({ kind: 'radio' }), indicatorClass)"
            aria-hidden="true"></span>
        <slot />
    </label>
</template>

<script lang="ts">
import type { Variant } from '../../colors';
import type { HTMLAttributes, Slot } from 'vue';

type RadioBoxModel = string | number;

type RadioBoxOptions = {
    class?: HTMLAttributes['class'];
    indicatorClass?: HTMLAttributes['class'];
    inputClass?: HTMLAttributes['class'];
    variant?: Variant;
    value: string | number;
};

export type RadioBoxProps = RadioBoxOptions & { modelValue?: RadioBoxModel };

export type RadioBoxEmits = { 'update:modelValue': [value: RadioBoxModel] };

export type RadioBoxSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';
import { choiceLabel, choiceInput, indicatorVariants } from '../input/variants';

const color = useColor();

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<RadioBoxOptions>(), {
    variant: 'secondary',
});
const model = defineModel<RadioBoxModel>();
defineSlots<RadioBoxSlots>();
</script>
