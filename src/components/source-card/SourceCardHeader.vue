<template>
    <figcaption
        data-slot="source-card-header"
        :class="
            cn(
                'flex items-center gap-2.5 py-[9px] pl-5 pr-3 border-b border-solid border-b-[color:var(--border)]',
                $props.class,
            )
        ">
        <slot />
    </figcaption>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceCardHeaderProps = {
    class?: HTMLAttributes['class'];
};

export type SourceCardHeaderSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SourceCardHeaderProps>();

defineSlots<SourceCardHeaderSlots>();
</script>
