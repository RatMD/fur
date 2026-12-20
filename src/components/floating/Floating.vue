<template>
    <Transition
        enter-active-class="motion-safe:animate-[fur-tip-in_160ms_ease-out_both]"
        leave-active-class="motion-safe:animate-[fur-tip-out_120ms_ease-in_both]">
        <div
            v-if="open && anchor"
            ref="panel"
            v-bind="$attrs"
            :data-side="placement"
            :class="
                cn(
                    'rat-floating fixed z-[9999] box-border max-w-[calc(100vw_-_16px)]',
                    $props.class,
                )
            "
            :style="position">
            <slot :side="placement" />
        </div>
    </Transition>
</template>

<script lang="ts">
import type { Side } from './position';
import type { HTMLAttributes, Slot } from 'vue';

export type FloatingProps = {
    anchor?: HTMLElement | null;
    open?: boolean;
    side?: Side;
    sideOffset?: number;
    class?: HTMLAttributes['class'];
};

export type FloatingEmits = { 'anchor-lost': [] };
export type FloatingSlots = { default?: Slot<{ side: Side }> };
</script>

<script lang="ts" setup>
import { computed, toRef, useTemplateRef } from 'vue';
import { cn } from '../../support/classNames';
import { usePosition } from './usePosition';

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<FloatingProps>(), { open: true, side: 'bottom' });
const emit = defineEmits<FloatingEmits>();
defineSlots<FloatingSlots>();

const panel = useTemplateRef<HTMLDivElement>('panel');
const { position, placement } = usePosition(
    computed(() => props.anchor ?? undefined),
    panel,
    toRef(props, 'open'),
    props,
    () => emit('anchor-lost'),
);

defineExpose({ panel });
</script>
