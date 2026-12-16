<template>
    <div
        :class="
            cn(
                'rat-header-actions flex items-center gap-[var(--header-action-gap,12px)] z-5 max-[1151px]:gap-3 max-[1051px]:ml-auto max-[768px]:gap-2.5 max-[768px]:pb-0.5',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SiteHeaderActionsProps = { class?: HTMLAttributes['class'] };
export type SiteHeaderActionsSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<SiteHeaderActionsProps>();
defineSlots<SiteHeaderActionsSlots>();
</script>
