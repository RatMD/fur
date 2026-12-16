<template>
    <h1
        data-slot="page-header-title"
        :id="id"
        :class="
            cn(
                'mt-5 mb-6 text-[clamp(38px,_4.5vw,_64px)] font-[850] tracking-[-0.05em] leading-[1.1] wrap-anywhere',
                $props.class,
            )
        ">
        <slot />
        <span v-if="dot" class="rat-page-title-dot text-primary">.</span>
    </h1>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type PageHeaderTitleProps = {
    class?: HTMLAttributes['class'];
    dot?: boolean;
};

export type PageHeaderTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import type { Ref } from 'vue';
import { inject } from 'vue';
import { cn } from '../../support/classNames';
withDefaults(defineProps<PageHeaderTitleProps>(), { dot: true });

defineSlots<PageHeaderTitleSlots>();
const id = inject<Ref<string> | undefined>('fur-page-title', undefined);
</script>
