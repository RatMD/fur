<template>
    <!-- A native VNode avoids resolving a globally registered Button back to itself. -->
    <component
        :is="h(href ? 'a' : 'button')"
        :class="
            cn(
                buttonVariants({ size, variant, soft, iconOnly, compactOnMobile, blocked }),
                $props.class,
            )
        "
        :data-variant="variant"
        :data-size="size"
        :style="{
            ...color(buttonColor(variant)),
            '--button-colour': colour,
            '--button-hover': hoverColor,
        }"
        :href="blocked ? undefined : href"
        :role="href && blocked ? 'link' : undefined"
        :type="href ? undefined : type"
        :disabled="href ? undefined : blocked"
        :aria-disabled="blocked || undefined"
        :aria-busy="loading || undefined"
        @click.capture="guard">
        <Transition
            enter-active-class="motion-safe:transition-[opacity,width,margin] duration-150"
            leave-active-class="motion-safe:transition-[opacity,width,margin] duration-150"
            enter-from-class="opacity-0 w-0 -mr-2.5"
            leave-to-class="opacity-0 w-0 -mr-2.5">
            <IconLoaderQuarter
                v-if="loading && !right"
                class="spinner motion-safe:animate-spin [animation-duration:850ms] [animation-timing-function:steps(8,end)]"
                :size="18"
                aria-hidden="true" />
            <span
                v-else-if="!loading && (iconLeft || icon || $slots.left)"
                class="glyph inline-flex"
                aria-hidden="true">
                <slot name="left"><component :is="iconLeft || icon" :size="18" /></slot>
            </span>
        </Transition>
        <span v-if="label" class="caption">{{ label }}</span>
        <slot v-if="!loading || !iconOnly" />
        <IconLoaderQuarter
            v-if="loading && right"
            class="spinner motion-safe:animate-spin [animation-duration:850ms] [animation-timing-function:steps(8,end)]"
            :size="18"
            aria-hidden="true" />
        <span
            v-else-if="!loading && (iconRight || $slots.right)"
            class="glyph inline-flex"
            aria-hidden="true">
            <slot name="right"><component :is="iconRight" :size="18" /></slot>
        </span>
        <small
            class="absolute top-full right-0 mt-1 text-[color:var(--header-muted,#bac6c0)] text-[10px] font-normal whitespace-nowrap"
            v-if="shortcut"
            aria-hidden="true">
            {{ shortcut }}
        </small>
    </component>
</template>

<script lang="ts">
import type { ButtonVariant } from './types';
import type { HTMLAttributes, Component, Slot } from 'vue';

export type ButtonProps = {
    class?: HTMLAttributes['class'];
    href?: string;
    variant?: ButtonVariant;
    colour?: string;
    size?: 'sm' | 'md' | 'lg' | 'default';
    iconOnly?: boolean;
    hoverColor?: string;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    loading?: boolean;
    soft?: boolean;
    icon?: Component;
    iconLeft?: Component;
    iconRight?: Component;
    shortcut?: string;
    label?: string;
    compactOnMobile?: boolean;
};

export type ButtonSlots = {
    left?: Slot;
    default?: Slot;
    right?: Slot;
};
</script>

<script lang="ts" setup>
import { IconLoaderQuarter } from '@tabler/icons-vue';
import { computed, h } from 'vue';
import { useColor } from '../../colors';
import { cn } from '../../support/classNames';
import { buttonColor, buttonVariants } from './variants';

const color = useColor();

defineOptions({ name: 'Button' });
const props = withDefaults(defineProps<ButtonProps>(), {
    variant: 'primary',
    size: 'md',
    type: 'button',
});
const slots = defineSlots<ButtonSlots>();

const right = computed(
    () => !!(props.iconRight || slots.right) && !(props.iconLeft || props.icon || slots.left),
);
const blocked = computed(() => props.disabled || props.loading);

/**
 * Block clicks while the button is disabled or loading.
 * @param event
 */
function guard(event: MouseEvent) {
    if (blocked.value) {
        event.preventDefault();
        event.stopImmediatePropagation();
    }
}
</script>
