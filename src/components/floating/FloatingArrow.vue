<template>
    <svg
        aria-hidden="true"
        width="12"
        height="6"
        viewBox="0 0 12 6"
        preserveAspectRatio="none"
        class="tip-arrow absolute"
        :style="[
            style,
            {
                width: width == null ? undefined : width + 'px',
                height: height == null ? undefined : height + 'px',
            },
        ]">
        <path d="M0 0h12L6 6Z" />
    </svg>
</template>

<script lang="ts">
export type FloatingArrowProps = { width?: number; height?: number };
</script>

<script lang="ts" setup>
import { inject } from 'vue';
import { arrowKey } from './context';

defineProps<FloatingArrowProps>();
const style = inject(arrowKey);
</script>
