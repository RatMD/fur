<template>
    <div
        role="tabpanel"
        tabindex="0"
        :id="group.id + '-panel-' + key"
        :aria-labelledby="group.id + '-tab-' + key"
        :hidden="!selected"
        :data-state="selected ? 'active' : 'inactive'"
        data-slot="tabs-content"
        :class="cn('min-w-0 [&[hidden]]:hidden', $props.class)">
        <slot v-if="selected || !group.unmountOnHide.value" />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type TabsContentProps = {
    class?: HTMLAttributes['class'];
    value: string;
};

export type TabsContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed } from 'vue';
import { cn } from '../../support/classNames';
import { useTabs } from './context';
const props = defineProps<TabsContentProps>();

defineSlots<TabsContentSlots>();

const group = useTabs();
const key = computed(() => encodeURIComponent(props.value));
const selected = computed(() => group.active.value === props.value);
</script>
