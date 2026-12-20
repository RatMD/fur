<template>
    <TooltipRoot :delay-duration="delay" :disabled="disabled" :feedback="feedback" :target="target">
        <TooltipTrigger v-if="$slots.default" as-child><slot /></TooltipTrigger>
        <FloatingPortal>
            <TooltipContent :side="side" :light="light" :class="$props.class">
                <slot name="content">{{ feedback || text }}</slot>
                <FloatingArrow v-if="arrow" />
            </TooltipContent>
        </FloatingPortal>
    </TooltipRoot>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TooltipProps = {
    class?: HTMLAttributes['class'];
    text?: string;
    light?: boolean;
    feedback?: string;

    /** Anchor feedback to a native control rendered outside the slot. */
    target?: HTMLElement;
    side?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
    arrow?: boolean;
    disabled?: boolean;
};

export type TooltipSlots = {
    default?: Slot;
    content?: Slot;
};
</script>

<script lang="ts" setup>
import { FloatingArrow, FloatingPortal } from '../floating';
import TooltipContent from './TooltipContent.vue';
import TooltipRoot from './TooltipRoot.vue';
import TooltipTrigger from './TooltipTrigger.vue';

withDefaults(defineProps<TooltipProps>(), { arrow: true });
defineSlots<TooltipSlots>();
</script>
