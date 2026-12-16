<template>
    <div
        data-slot="tabs-actions"
        :class="cn('tools flex items-center gap-1.5 ml-auto mr-1.5', $props.class)">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TabsActionsProps = {
    class?: HTMLAttributes['class'];
};

export type TabsActionsSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<TabsActionsProps>();

defineSlots<TabsActionsSlots>();
</script>
