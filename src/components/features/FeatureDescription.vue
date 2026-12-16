<template>
    <div
        data-slot="feature-description"
        :class="
            cn(
                'rat-feature-list-description mt-1 text-[color:var(--foreground-muted)] text-[13px] leading-[1.7]',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type FeatureDescriptionProps = {
    class?: HTMLAttributes['class'];
};

export type FeatureDescriptionSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<FeatureDescriptionProps>();

defineSlots<FeatureDescriptionSlots>();
</script>
