<template>
    <button
        ref="trigger"
        @keydown.esc="close"
        type="button"
        :class="
            cn(
                'rat-project-trigger min-w-0 relative flex items-center gap-3.5 min-h-12 py-2 px-2.5 text-inherit',
                'bg-transparent border-0 text-[26px] font-extrabold tracking-[-0.04em] cursor-pointer',
                'transition-[color] duration-280 motion-reduce:transition-none',
                '[&:is(:hover,:focus-visible,[aria-expanded=true])]:text-[color:var(--header-accent,var(--color-primary))]',
                '[&[aria-expanded=true]_.rat-project-chevron]:rotate-180',
                'max-[1220px]:text-[20px] max-[1220px]:gap-2 max-[900px]:text-[17px] max-[768px]:px-0 max-[768px]:gap-2',
                $props.class,
            )
        "
        :aria-expanded="active === 'selector'"
        :aria-controls="id"
        @click="toggle('selector')"
        @keydown.down.prevent="focusFirst">
        <span
            class="rat-project-mark text-[color:var(--header-accent,var(--color-primary))] transition-[color] duration-280 font-mono text-[37px] font-medium leading-[1] max-[768px]:text-[29px] motion-reduce:transition-none"
            aria-hidden="true">
            {{ mark }}
        </span>
        <span class="rat-project-name truncate">
            {{ label }}
        </span>
        <IconChevronDown
            class="rat-project-chevron shrink-0 transition-[rotate] duration-280 motion-reduce:transition-none"
            :size="14"
            aria-hidden="true" />
    </button>
    <Transition
        enter-active-class="motion-safe:transition duration-280"
        leave-active-class="motion-safe:transition duration-280"
        enter-from-class="opacity-0 -translate-y-6"
        leave-to-class="opacity-0 -translate-y-6">
        <SubHeroMenu
            :label="labels?.projects"
            :links-label="labels?.projectLinks"
            :current-label="labels?.currentProject"
            v-if="active === 'selector'"
            :id="id"
            :items="items"
            :footer-links="footerLinks ?? []"
            @select="close" />
    </Transition>
</template>

<script lang="ts">
import type { HeaderSelector, HeaderLabels } from './types';
import type { HTMLAttributes } from 'vue';

export type SiteHeaderSelectorProps = HeaderSelector & {
    labels?: HeaderLabels;
    class?: HTMLAttributes['class'];
};
</script>

<script lang="ts" setup>
import { IconChevronDown } from '@tabler/icons-vue';
import { nextTick, ref, useId } from 'vue';
import { cn } from '../../support/classNames';
import SubHeroMenu from './SubHeroMenu.vue';
import { useHeader } from './useHeader';

withDefaults(defineProps<SiteHeaderSelectorProps>(), { mark: '/' });
const { active, toggle, close } = useHeader();
const trigger = ref<HTMLButtonElement>();
const id = useId();

/**
 * Open the selector and focus its first project link.
 * @returns A promise that resolves after focus moves.
 */
async function focusFirst(): Promise<void> {
    active.value = 'selector';
    await nextTick();
    document.getElementById(id)?.querySelector<HTMLAnchorElement>('a')?.focus();
}

defineExpose({ trigger });
</script>
