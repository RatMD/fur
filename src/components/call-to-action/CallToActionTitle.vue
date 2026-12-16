<template>
    <h2
        data-slot="call-to-action-title"
        :id="id"
        :class="
            cn(
                'm-0 text-[clamp(32px,3.2vw,44px)] font-extrabold leading-[1.08] tracking-[-0.045em] whitespace-pre-line max-[768px]:text-[34px]',
                $props.class,
            )
        ">
        <slot />
    </h2>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type CallToActionTitleProps = {
    class?: HTMLAttributes['class'];
};

export type CallToActionTitleSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import type { Ref } from 'vue';
import { inject } from 'vue';
import { cn } from '../../support/classNames';
defineProps<CallToActionTitleProps>();

defineSlots<CallToActionTitleSlots>();
const id = inject<Ref<string> | undefined>('fur-cta-title', undefined);
</script>
