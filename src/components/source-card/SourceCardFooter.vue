<template>
    <div
        data-slot="source-card-footer"
        :class="
            cn(
                'flex items-center gap-2.5 py-[9px] pl-5 pr-3 justify-between border-t border-solid border-t-[color:var(--border)] bg-[color:var(--surface-muted)]',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceCardFooterProps = {
    class?: HTMLAttributes['class'];
};

export type SourceCardFooterSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SourceCardFooterProps>();

defineSlots<SourceCardFooterSlots>();
</script>
