<template>
    <span :class="cn('field-select relative block', wrapperClass)">
        <select
            :class="cn(fieldVariants({ kind: 'select' }), $props.class)"
            v-bind="$attrs"
            v-model="value">
            <slot />
        </select>
        <IconChevronDown
            class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[color:var(--foreground-muted)] peer-disabled:opacity-55"
            :size="17"
            aria-hidden="true" />
    </span>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

type SelectModel = string | number;

type SelectOptions = { class?: HTMLAttributes['class']; wrapperClass?: HTMLAttributes['class'] };

export type SelectProps = SelectOptions & { modelValue?: SelectModel };

export type SelectEmits = { 'update:modelValue': [value: SelectModel] };

export type SelectSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { IconChevronDown } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';
import { fieldVariants } from '../input/variants';

defineOptions({ inheritAttrs: false });
const value = defineModel<SelectModel>();
defineProps<SelectOptions>();
defineSlots<SelectSlots>();
</script>
