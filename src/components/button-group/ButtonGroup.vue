<template>
    <div
        role="group"
        :aria-label="label"
        :class="
            cn(
                'rat-button-group inline-flex items-center gap-3 flex-wrap',
                { 'is-compact': compact },
                compact && [
                    'gap-0 flex-nowrap [&_.button_+_.button]:border-l [&_.button_+_.button]:border-solid',
                    '[&_.button_+_.button]:border-l-[color-mix(in_srgb,currentColor_23%,transparent)]',
                    '[&_.button]:translate-none',
                ],
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type ButtonGroupProps = {
    class?: HTMLAttributes['class'];
    compact?: boolean;
    label?: string;
};

export type ButtonGroupSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<ButtonGroupProps>();
defineSlots<ButtonGroupSlots>();
</script>
