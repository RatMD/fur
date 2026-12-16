<template>
    <aside
        data-slot="preview-settings"
        :aria-label="label"
        :class="
            cn(
                'rat-browser-settings min-w-0 border-l border-solid border-l-[color:var(--browser-divider)] bg-[color:var(--browser-chrome)] rounded-br-[11px] max-[761px]:border-l-0 max-[761px]:border-t max-[761px]:border-t-[color:var(--browser-divider)] max-[761px]:rounded-[0_0_11px_11px] min-[762px]:col-start-2 min-[762px]:row-start-2',
                $props.class,
            )
        ">
        <div
            class="rat-browser-settings-heading flex items-center justify-between gap-3 py-3.5 px-4.5 border-b border-solid border-b-[color:var(--browser-divider)] text-[11px] font-[650]">
            <span>{{ label }}</span>
            <slot name="actions" />
        </div>
        <ScrollArea
            class="rat-browser-settings-scroll max-h-[560px] max-[761px]:max-h-[360px]"
            :label="label"
            viewport-class="p-[18px] pr-6">
            <slot />
        </ScrollArea>
    </aside>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewSettingsProps = {
    class?: HTMLAttributes['class'];
    label?: string;
};

export type PreviewSettingsSlots = { default?: Slot; actions?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import ScrollArea from '../scroll-area/ScrollArea.vue';
withDefaults(defineProps<PreviewSettingsProps>(), { label: 'Configuration' });

defineSlots<PreviewSettingsSlots>();
</script>
