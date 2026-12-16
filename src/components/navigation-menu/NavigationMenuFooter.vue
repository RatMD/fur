<template>
    <div
        :class="
            cn(
                'relative flex items-center gap-3 border-t border-solid border-x-0 border-b-0 border-black/10 p-3',
                $props.class,
            )
        ">
        <slot />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type NavigationMenuFooterProps = { class?: HTMLAttributes['class'] };
export type NavigationMenuFooterSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<NavigationMenuFooterProps>();
defineSlots<NavigationMenuFooterSlots>();
</script>
