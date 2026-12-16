<template>
    <label :style="color(variant)" :class="cn(choiceLabel, $props.class)">
        <input
            :class="cn(choiceInput, inputClass)"
            v-bind="$attrs"
            type="checkbox"
            role="switch"
            v-model="model" />
        <span
            :class="cn(indicatorVariants({ kind: 'switch' }), indicatorClass)"
            aria-hidden="true"></span>
        <slot />
    </label>
</template>

<script lang="ts">
import type { Variant } from '../../colors';
import type { HTMLAttributes, Slot } from 'vue';

type SwitchModel = boolean;

type SwitchOptions = {
    class?: HTMLAttributes['class'];
    indicatorClass?: HTMLAttributes['class'];
    inputClass?: HTMLAttributes['class'];
    variant?: Variant;
};

export type SwitchProps = SwitchOptions & { modelValue?: SwitchModel };

export type SwitchEmits = { 'update:modelValue': [value: SwitchModel] };

export type SwitchSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';
import { choiceLabel, choiceInput, indicatorVariants } from '../input/variants';

const color = useColor();

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<SwitchOptions>(), { variant: 'secondary' });
const model = defineModel<SwitchModel>();
defineSlots<SwitchSlots>();
</script>
