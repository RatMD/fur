<template>
    <Section
        :class="
            cn(
                'rat-page-header relative m-0 pt-18 px-0 pb-25 bg-rat-ink text-[#f2f5f2]',
                'max-md:pt-10 max-md:pb-20',
                $props.class,
            )
        "
        variant="ink"
        :container="false"
        :aria-labelledby="id">
        <div
            class="rat-page-header-inner w-[min(var(--content-width,1320px),calc(100%_-_2_*_var(--content-gutter,40px)))] mx-auto">
            <slot />
        </div>
        <div
            v-if="edge"
            class="rat-page-header-edge absolute top-auto inset-x-0 bottom-0 [--section-background:var(--surface)]">
            <SectionEdge />
        </div>
    </Section>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PageHeaderProps = {
    class?: HTMLAttributes['class'];
    headingId?: string;
    edge?: boolean;
};

export type PageHeaderSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed, provide, useId } from 'vue';
import { cn } from '../../support/classNames';
import Section from '../section/Section.vue';
import SectionEdge from '../section/SectionEdge.vue';
const props = withDefaults(defineProps<PageHeaderProps>(), { edge: true });

defineSlots<PageHeaderSlots>();
const fallback = useId();
const id = computed(() => props.headingId ?? fallback);
provide('fur-page-title', id);
</script>
