<template>
    <TabsActions
        data-slot="source-tabs-actions"
        :class="
            cn(
                'font-mono font-normal text-[11px] leading-normal text-[color:var(--browser-muted,var(--foreground-muted))]',
                $props.class,
            )
        ">
        <slot />
    </TabsActions>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceTabsActionsProps = {
    class?: HTMLAttributes['class'];
};

export type SourceTabsActionsSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import TabsActions from '../tabs/TabsActions.vue';
defineProps<SourceTabsActionsProps>();

defineSlots<SourceTabsActionsSlots>();
</script>
