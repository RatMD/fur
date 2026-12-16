<template>
    <Section
        as="footer"
        :class="
            cn(
                'rat-site-footer [--section-background:var(--footer-background,#1c1f20)] mt-14 pt-14',
                'text-[#c3ccc7]',
                $props.class,
            )
        "
        variant="dark"
        :edge-top="edge">
        <slot />
    </Section>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteFooterProps = { class?: HTMLAttributes['class']; edge?: boolean };
export type SiteFooterSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import Section from '../section/Section.vue';

defineSlots<SiteFooterSlots>();
withDefaults(defineProps<SiteFooterProps>(), { edge: true });
</script>
