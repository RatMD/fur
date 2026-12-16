<template>
    <textarea
        :class="cn(fieldVariants({ kind: 'textarea' }), $props.class)"
        v-model="value"
        :rows="rows" />
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

type TextareaModel = string;

type TextareaOptions = { class?: HTMLAttributes['class']; rows?: number };

export type TextareaProps = TextareaOptions & { modelValue?: TextareaModel };

export type TextareaEmits = { 'update:modelValue': [value: TextareaModel] };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import { fieldVariants } from '../input/variants';

withDefaults(defineProps<TextareaOptions>(), { rows: 4 });
const value = defineModel<TextareaModel>();
</script>
