<template>
    <Section
        :class="
            cn(
                'rat-call-to-action-surround pt-[var(--section-edge-height,56px)]',
                'max-[768px]:[--section-edge-height:32px]',
                $props.class,
            )
        "
        :variant="surroundVariant"
        :container="false"
        :aria-labelledby="id">
        <Section
            class="rat-call-to-action pt-11 pb-[calc(44px_+_var(--section-edge-height,56px))] max-[540px]:pt-8 max-[540px]:pb-[calc(32px_+_var(--section-edge-height,56px))]"
            :variant="variant"
            :edge-top="edge">
            <div
                class="rat-call-to-action-inner flex items-center justify-between gap-12 max-[1100px]:flex-col max-[1100px]:items-start max-[1100px]:gap-7">
                <slot />
            </div>
        </Section>
    </Section>
</template>

<script lang="ts">
import type { SectionVariant } from '../section/types';
import type { HTMLAttributes, Slot } from 'vue';
export type CallToActionProps = {
    class?: HTMLAttributes['class'];
    headingId?: string;
    variant?: SectionVariant;
    surroundVariant?: SectionVariant;
    edge?: boolean;
};

export type CallToActionSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed, provide, useId } from 'vue';
import { cn } from '../../support/classNames';
import Section from '../section/Section.vue';
const props = withDefaults(defineProps<CallToActionProps>(), {
    variant: 'primary',
    surroundVariant: 'surface',
    edge: true,
});

defineSlots<CallToActionSlots>();
const fallback = useId();
const id = computed(() => props.headingId ?? fallback);
provide('fur-cta-title', id);
</script>
