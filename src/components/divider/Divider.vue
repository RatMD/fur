<template>
    <div
        role="separator"
        :aria-orientation="orientation"
        :class="
            cn(
                'shrink-0 bg-current/20',
                orientation === 'vertical' ? 'w-px h-6' : 'h-px w-full',
                $props.class,
            )
        " />
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type DividerProps = {
    class?: HTMLAttributes['class'];
    orientation?: 'horizontal' | 'vertical';
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<DividerProps>(), { orientation: 'horizontal' });
</script>
