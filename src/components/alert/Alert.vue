<template>
    <div
        role="note"
        :data-variant="variant"
        :style="
            variant === 'note' && !customNote
                ? { '--fur-fill': 'var(--foreground-muted)' }
                : color(variant)
        "
        :class="
            cn(
                'rat-alert box-border min-w-0 rounded-none border-0 border-s-4 border-solid px-5 py-4',
                'font-sans text-sm leading-6 text-[color:var(--foreground)] wrap-anywhere',
                '[--alert-accent:color-mix(in_srgb,var(--fur-fill),var(--foreground)_15%)]',
                'border-[color:var(--fur-border,var(--alert-accent))]',
                'bg-[color-mix(in_srgb,var(--fur-fill)_10%,var(--surface))]',
                'dark:bg-[color-mix(in_srgb,var(--fur-fill)_18%,var(--surface))]',
                $props.class,
            )
        ">
        <div
            v-if="title || $slots.title || icon"
            class="mb-2 flex items-center gap-2 font-bold leading-5 text-[color-mix(in_srgb,var(--fur-fill),var(--foreground)_65%)]">
            <component :is="icon" v-if="icon" :size="18" class="shrink-0" aria-hidden="true" />
            <slot name="title">{{ title }}</slot>
        </div>
        <div class="[&>:first-child]:mt-0 [&>:last-child]:mb-0">
            <slot />
        </div>
    </div>
</template>

<script lang="ts">
import type { Variant } from '../../colors';
import type { Component, HTMLAttributes, Slot } from 'vue';

export type AlertProps = {
    class?: HTMLAttributes['class'];
    variant?: Variant;
    title?: string;
    icon?: Component;
};

export type AlertSlots = {
    title?: Slot;
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { useColor } from '../../colors';
import { useFur } from '../../fur';
import { cn } from '../../support/classNames';

withDefaults(defineProps<AlertProps>(), { variant: 'info' });
defineSlots<AlertSlots>();

const customNote = useFur().colors?.note;
const color = useColor();
</script>
