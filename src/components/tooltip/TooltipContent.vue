<template>
    <Floating
        :id="id"
        :anchor="anchor"
        :open="open"
        :side="side"
        :side-offset="sideOffset"
        @anchor-lost="events.close"
        role="tooltip"
        :data-light="light"
        :class="
            cn(
                'rat-tooltip z-[10000] max-w-[min(280px,calc(100vw_-_16px))] rounded-none bg-[#101214] px-[11px] py-[7px] font-sans text-xs font-medium leading-normal wrap-anywhere text-white',
                light ? 'bg-white! text-[#101214]!' : 'dark:bg-white! dark:text-[#101214]!',
                $props.class,
            )
        "
        @pointerenter="events.cancel"
        @pointerleave="events.leave">
        <slot />
    </Floating>
</template>

<script lang="ts">
import type { Side } from '../floating/position';
import type { HTMLAttributes, Slot } from 'vue';

export type TooltipContentProps = {
    side?: Side;
    sideOffset?: number;
    light?: boolean;
    class?: HTMLAttributes['class'];
};
export type TooltipContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed } from 'vue';
import { cn } from '../../support/classNames';
import { Floating } from '../floating';
import { useLayer } from '../floating/context';
import { useTooltip } from './context';

withDefaults(defineProps<TooltipContentProps>(), { side: 'top' });
defineSlots<TooltipContentSlots>();
const { id, open } = useLayer('tooltip');
const events = useTooltip();
const anchor = computed(events.target);
</script>
