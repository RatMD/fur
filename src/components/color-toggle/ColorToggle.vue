<template>
    <button
        type="button"
        :class="
            cn(
                'rat-color-toggle w-10 h-5.5 p-0.5 box-border border border-solid',
                modelValue
                    ? '[--toggle-bg:#354044] [--toggle-border:#718078] [--toggle-thumb:#e6eeeb] [--toggle-icon:#202628]'
                    : '[--toggle-bg:#e8edeb] [--toggle-border:#a6b4af] [--toggle-thumb:#fff] [--toggle-icon:#53605b]',
                'border-[color:var(--header-toggle-border,var(--toggle-border))] rounded-[20px]',
                'bg-[color:var(--header-toggle-background,var(--toggle-bg))] cursor-pointer',
                'transition-[background-color,border-color,box-shadow] duration-200',
                'hover:border-[color:var(--header-accent,var(--color-primary))]',
                'hover:bg-[color-mix(in_srgb,var(--header-accent,var(--color-primary))_14%,var(--header-toggle-background,var(--toggle-bg)))]',
                'hover:shadow-[0_0_0_3px_color-mix(in_srgb,var(--header-accent,var(--color-primary))_15%,transparent)]',
                'focus-visible:border-[color:var(--header-accent,var(--color-primary))]',
                'focus-visible:bg-[color-mix(in_srgb,var(--header-accent,var(--color-primary))_14%,var(--header-toggle-background,var(--toggle-bg)))]',
                'focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--header-accent,var(--color-primary))_15%,transparent)]',
                'motion-reduce:transition-none',
                $props.class,
            )
        "
        role="switch"
        :aria-checked="modelValue"
        :aria-label="label"
        @click="emit('update:modelValue', !modelValue)">
        <span
            :class="
                cn(
                    'rat-color-toggle-thumb relative block w-4 h-4 rounded-full',
                    'bg-[color:var(--header-toggle-thumb,var(--toggle-thumb))] text-[color:var(--header-toggle-icon,var(--toggle-icon))]',
                    '[transition:translate_0.3s_cubic-bezier(0.45,0,0.55,1),background-color_0.2s,color_0.2s]',
                    '[&_svg]:absolute [&_svg]:inset-0.5',
                    '[&_svg]:[transition:opacity_0s_0.15s,transform_0.3s_cubic-bezier(0.45,0,0.55,1)]',
                    'motion-reduce:transition-none motion-reduce:[&_svg]:transition-none',
                    { 'is-dark': modelValue },
                    modelValue && [
                        'translate-x-[18px] [&_.rat-toggle-sun]:opacity-0',
                        '[&_.rat-toggle-sun]:[transform:rotate(180deg)_scale(0.5)] [&_.rat-toggle-moon]:opacity-100',
                        '[&_.rat-toggle-moon]:[transform:rotate(0)_scale(1)]',
                    ],
                )
            ">
            <IconSun class="rat-toggle-sun" :size="12" aria-hidden="true" />
            <IconMoon
                class="rat-toggle-moon opacity-0 [transform:rotate(-180deg)_scale(0.5)]"
                :size="12"
                aria-hidden="true" />
        </span>
    </button>
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type ColorToggleProps = {
    class?: HTMLAttributes['class'];
    modelValue: boolean;
    label?: string;
};

export type ColorToggleEmits = { 'update:modelValue': [value: boolean] };
</script>

<script lang="ts" setup>
import { IconMoon, IconSun } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';

withDefaults(defineProps<ColorToggleProps>(), {
    label: 'Dark colour scheme',
});
const emit = defineEmits<ColorToggleEmits>();
</script>
