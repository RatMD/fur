<template>
    <span :class="cn('rat-brand-name whitespace-nowrap', $props.class)">
        <template v-if="parts?.length">
            <span
                v-for="(part, index) in parts"
                :key="index"
                :class="
                    cn(
                        part.weight ? `rat-brand-name-${part.weight}` : undefined,
                        part.weight === 'strong'
                            ? 'font-extrabold'
                            : part.weight === 'light'
                              ? 'font-light'
                              : undefined,
                    )
                ">
                {{ part.text }}
            </span>
        </template>
        <template v-else>{{ label }}</template>
    </span>
</template>

<script lang="ts">
import type { BrandNamePart } from './types';
import type { HTMLAttributes } from 'vue';

export type BrandNameProps = {
    class?: HTMLAttributes['class'];
    label: string;
    parts?: BrandNamePart[] | undefined;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

defineProps<BrandNameProps>();
</script>
