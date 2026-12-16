<template>
    <button
        type="button"
        :class="
            cn(
                'rat-mobile-trigger min-[1051px]:hidden bg-transparent border border-solid border-[#687470] text-inherit w-11 h-11 place-items-center cursor-pointer max-[1051px]:grid',
                $props.class,
            )
        "
        :aria-expanded="mobileOpen"
        :aria-controls="mobileId"
        :aria-label="
            mobileOpen ? (closeLabel ?? 'Close navigation') : (openLabel ?? 'Open navigation')
        "
        @click="toggleMobile">
        <slot>
            <component :is="mobileOpen ? IconX : IconMenu2" :size="22" aria-hidden="true" />
        </slot>
    </button>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteHeaderToggleProps = {
    class?: HTMLAttributes['class'];
    openLabel?: string;
    closeLabel?: string;
};
export type SiteHeaderToggleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { IconMenu2, IconX } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';
import { useHeader } from './useHeader';
defineProps<SiteHeaderToggleProps>();
defineSlots<SiteHeaderToggleSlots>();
const { mobileOpen, mobileId, toggleMobile } = useHeader();
</script>
