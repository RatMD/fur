<template>
    <TabsContent
        data-slot="preview-source"
        value="source"
        :class="
            cn(
                'rat-browser-source-panel min-w-0 max-w-full overflow-hidden rounded-[0_0_11px_11px] col-start-1',
                $props.class,
            )
        ">
        <slot />
    </TabsContent>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewSourceProps = {
    class?: HTMLAttributes['class'];
};

export type PreviewSourceSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import { TabsContent } from '../tabs';
defineProps<PreviewSourceProps>();

defineSlots<PreviewSourceSlots>();
</script>
