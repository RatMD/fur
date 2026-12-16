<template>
    <label :style="color(variant)" :class="cn(choiceLabel, $props.class)">
        <input
            :class="cn(choiceInput, inputClass)"
            v-bind="$attrs"
            type="checkbox"
            v-model="model" />
        <span
            :class="cn(indicatorVariants({ kind: 'checkbox' }), indicatorClass)"
            aria-hidden="true">
            <IconCheck :size="15" :stroke-width="3" />
        </span>
        <slot />
    </label>
</template>

<script lang="ts">
import type { Variant } from '../../colors';
import type { HTMLAttributes, Slot } from 'vue';

type CheckboxModel = boolean | (string | number)[];

type CheckboxOptions = {
    class?: HTMLAttributes['class'];
    indicatorClass?: HTMLAttributes['class'];
    inputClass?: HTMLAttributes['class'];
    variant?: Variant;
};

export type CheckboxProps = CheckboxOptions & { modelValue?: CheckboxModel };

export type CheckboxEmits = { 'update:modelValue': [value: CheckboxModel] };

export type CheckboxSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { IconCheck } from '@tabler/icons-vue';
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';
import { choiceLabel, choiceInput, indicatorVariants } from '../input/variants';

const color = useColor();

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<CheckboxOptions>(), { variant: 'secondary' });
const model = defineModel<CheckboxModel>();
defineSlots<CheckboxSlots>();
</script>
