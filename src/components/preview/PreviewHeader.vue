<template>
    <header
        data-slot="preview-header"
        :class="
            cn(
                'rat-browser-chrome flex flex-wrap items-center gap-[14px] min-h-[42px] py-2.5 px-4 border-b border-solid border-b-[color:var(--browser-divider)] rounded-[11px_11px_0_0] bg-[color:var(--browser-chrome)] max-[421px]:gap-[10px] max-[421px]:px-3 col-span-full',
                $props.class,
            )
        ">
        <div
            v-if="lights"
            class="rat-browser-lights flex gap-[7px] shrink-0 [&_i]:w-[11px] [&_i]:h-[11px] [&_i]:rounded-full [&_i]:bg-[#ff5f57] [&_i]:shadow-[inset_0_0_0_1px_#0001] [&_i:nth-child(2)]:bg-[#febc2e] [&_i:nth-child(3)]:bg-[#28c840] max-[421px]:gap-[5px] max-[421px]:[&_i]:w-[9px] max-[421px]:[&_i]:h-[9px]"
            aria-hidden="true">
            <i />
            <i />
            <i />
        </div>
        <slot />
    </header>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PreviewHeaderProps = {
    class?: HTMLAttributes['class'];
    lights?: boolean;
};

export type PreviewHeaderSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<PreviewHeaderProps>(), { lights: true });

defineSlots<PreviewHeaderSlots>();
</script>
