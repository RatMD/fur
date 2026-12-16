<template>
    <div
        data-slot="preview-actions"
        :class="
            cn(
                'rat-browser-appearance ml-auto flex items-center flex-wrap gap-2 min-w-0 max-[421px]:gap-[6px]',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewActionsProps = {
    class?: HTMLAttributes['class'];
};

export type PreviewActionsSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<PreviewActionsProps>();

defineSlots<PreviewActionsSlots>();
</script>
