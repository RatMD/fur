<template>
    <div
        data-slot="source-card-actions"
        :class="
            cn(
                'ml-auto flex items-center gap-2.5 text-[color:var(--foreground-muted)] text-[11px] wrap-anywhere [&_.button]:text-[color:var(--secondary-on-light)] dark:[&_.button]:text-secondary',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceCardActionsProps = {
    class?: HTMLAttributes['class'];
};

export type SourceCardActionsSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SourceCardActionsProps>();

defineSlots<SourceCardActionsSlots>();
</script>
