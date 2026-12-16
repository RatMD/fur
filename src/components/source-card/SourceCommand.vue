<template>
    <div
        data-slot="source-command"
        :class="cn('command flex w-full items-center gap-2.5 justify-between', $props.class)">
        <code class="wrap-anywhere min-w-0 font-mono font-semibold">
            <span
                class="prompt mr-[0.75em] text-success select-none dark:text-[color-mix(in_srgb,var(--color-success),white_40%)]"
                aria-hidden="true">
                $
            </span>
            <slot>{{ source }}</slot>
        </code>
        <CopyButton
            class="text-[color:var(--secondary-on-light)] dark:text-secondary"
            :source="source"
            :label="label" />
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type SourceCommandProps = {
    class?: HTMLAttributes['class'];
    source: string;
    label?: string;
};

export type SourceCommandSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import CopyButton from '../source/CopyButton.vue';
withDefaults(defineProps<SourceCommandProps>(), { label: 'command' });

defineSlots<SourceCommandSlots>();
</script>
