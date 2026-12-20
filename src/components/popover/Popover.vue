<template>
    <PopoverRoot
        :open="open"
        :default-open="defaultOpen"
        :disabled="disabled"
        @update:open="emit('update:open', $event)">
        <PopoverTrigger as-child><slot /></PopoverTrigger>
        <FloatingPortal>
            <PopoverContent
                :label="label"
                :side="side"
                :side-offset="sideOffset"
                :class="$props.class">
                <slot name="content" />
                <FloatingArrow v-if="arrow" />
            </PopoverContent>
        </FloatingPortal>
    </PopoverRoot>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PopoverProps = {
    label: string;
    class?: HTMLAttributes['class'];
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    side?: 'top' | 'bottom' | 'left' | 'right';
    sideOffset?: number;
    arrow?: boolean;
};
export type PopoverSlots = { default?: Slot; content?: Slot };
export type PopoverEmits = { 'update:open': [value: boolean] };
</script>

<script lang="ts" setup>
import { FloatingArrow, FloatingPortal } from '../floating';
import PopoverContent from './PopoverContent.vue';
import PopoverRoot from './PopoverRoot.vue';
import PopoverTrigger from './PopoverTrigger.vue';

withDefaults(defineProps<PopoverProps>(), { open: undefined, arrow: true });
const emit = defineEmits<PopoverEmits>();
defineSlots<PopoverSlots>();
</script>
