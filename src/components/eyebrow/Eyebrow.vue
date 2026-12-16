<template>
    <p
        :class="
            cn(
                'eyebrow page-eyebrow mb-6 flex items-center gap-3 font-mono text-[11px] leading-[1.6]',
                'font-medium tracking-[1.6px] uppercase max-md:text-[10px]',
                $props.class,
            )
        ">
        <span
            v-if="mark"
            :style="{ color: markColour }"
            class="page-eyebrow-mark shrink-0 text-[var(--eyebrow-accent,var(--color-primary))]"
            aria-hidden="true">
            <slot name="mark">
                <template v-if="typeof mark === 'string'">{{ mark }}</template>
                <component v-else :is="icon ?? IconPlus" :size="14" :stroke-width="3" />
            </slot>
        </span>
        <span><slot /></span>
    </p>
</template>

<script lang="ts">
import type { HTMLAttributes, Component, Slot } from 'vue';

export type EyebrowProps = {
    class?: HTMLAttributes['class'];
    mark?: boolean | string;
    icon?: Component;
    markColour?: string;
};

export type EyebrowSlots = {
    mark?: Slot;
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { IconPlus } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';

withDefaults(defineProps<EyebrowProps>(), {
    mark: true,
});
defineSlots<EyebrowSlots>();
</script>
