<template>
    <div
        :class="
            cn(
                'rat-project-menu text-[#202628]',
                'bg-[linear-gradient(to_bottom,#f3f4f6_0_var(--header-height,128px),#fff_var(--header-height,128px)_100%)]',
                'absolute top-0 inset-x-0 z-2 pt-[calc(var(--header-height,128px)_+_42px)] px-0 pb-3.5 after:absolute',
                'after:top-auto after:inset-x-0 after:bottom-[-55px] after:h-14 after:bg-white',
                'after:[clip-path:polygon(0_0,100%_0,77%_100%)]',
                'max-[768px]:pt-[calc(var(--header-height,128px)_+_20px)]',
                $props.class,
            )
        ">
        <ScrollArea
            class="rat-project-menu-scroll w-[min(var(--content-width),calc(100%_-_2_*_var(--content-gutter)))] mx-auto max-h-[calc(100dvh_-_var(--header-height,128px)_-_70px)]"
            :label="label"
            viewport-class="rat-hero-viewport">
            <div
                class="rat-project-grid grid grid-cols-3 gap-7 py-0 px-1 max-[768px]:grid-cols-1 max-[768px]:gap-4">
                <article
                    v-for="entry in items"
                    :key="entry.id"
                    class="rat-project-column flex flex-col min-w-0">
                    <h3
                        class="flex items-center gap-3 min-h-[65px] pt-1.5 pb-[19px] px-0 m-0 border-b border-solid border-b-[#dfe6e1] text-[19px] font-[750] [&_svg]:text-[color:var(--header-light-accent)] max-[768px]:min-h-0 max-[768px]:pb-3">
                        <component
                            v-if="entry.icon"
                            :is="entry.icon"
                            :size="24"
                            aria-hidden="true" />
                        {{ entry.label }}
                    </h3>
                    <p
                        class="flex-1 m-0 py-6 text-[#53675b] text-[14px] leading-[1.8] max-[768px]:py-3.5">
                        {{ entry.description }}
                    </p>
                    <a
                        class="rat-project-action flex justify-center items-center gap-2 min-h-10.5 py-2.5 px-3 border border-solid border-[#aebfb4] text-[12px] font-[650] text-inherit no-underline transition-[background-color,border-color] duration-180 hover:bg-[color:var(--header-hover-surface)] hover:border-[color:var(--header-light-accent)] hover:text-[color:var(--header-light-accent)] focus-visible:bg-[color:var(--header-hover-surface)] focus-visible:border-[color:var(--header-light-accent)] focus-visible:text-[color:var(--header-light-accent)] aria-[current]:bg-[color:var(--header-hover-surface)] aria-[current]:border-[color:var(--header-light-accent)] aria-[current]:text-[color:var(--header-light-accent)] [&[aria-current]:hover]:bg-[color-mix(in_srgb,var(--header-light-accent)_15%,white)]"
                        :href="entry.href"
                        :aria-current="entry.current ? 'true' : undefined"
                        @click="emit('select')">
                        {{
                            entry.current
                                ? (entry.currentLabel ?? currentLabel)
                                : (entry.actionLabel ?? `Explore ${entry.label}`)
                        }}
                        <component
                            :is="entry.current ? IconPaw : IconArrowRight"
                            :size="16"
                            aria-hidden="true" />
                    </a>
                </article>
            </div>
            <nav
                v-if="footerLinks.length"
                class="rat-project-footer flex justify-between flex-wrap gap-5 mt-6 mb-0 mx-1 min-h-13.5 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2.5 [&_a]:text-[12px] [&_a]:font-semibold [&_a]:text-inherit [&_a]:no-underline [&_a]:transition-[color] [&_a]:duration-180 [&_a:is(:hover,:focus-visible)]:text-[color:var(--link-hover-colour,var(--header-light-accent))]"
                :aria-label="linksLabel">
                <a
                    v-for="link in footerLinks"
                    :key="link.href"
                    :href="link.href"
                    :style="{ '--link-hover-colour': link.hoverColour }"
                    @click="emit('select')">
                    <component v-if="link.icon" :is="link.icon" :size="18" aria-hidden="true" />
                    {{ link.label }}
                    <IconArrowRight v-if="!link.icon" :size="16" aria-hidden="true" />
                </a>
            </nav>
        </ScrollArea>
    </div>
</template>

<script lang="ts">
import type { HeaderLink, HeroEntry } from './types';
import type { HTMLAttributes } from 'vue';

export type SubHeroMenuProps = {
    class?: HTMLAttributes['class'];
    items: HeroEntry[];
    footerLinks?: HeaderLink[];
    label?: string;
    linksLabel?: string;
    currentLabel?: string;
};

export type SubHeroMenuEmits = { select: [] };
</script>

<script lang="ts" setup>
import { IconArrowRight, IconPaw } from '@tabler/icons-vue';
import { cn } from '../../support/classNames';
import ScrollArea from '../scroll-area/ScrollArea.vue';

withDefaults(defineProps<SubHeroMenuProps>(), {
    footerLinks: () => [],
    label: 'Project navigation',
    linksLabel: 'More project links',
    currentLabel: "You're already here",
});
const emit = defineEmits<SubHeroMenuEmits>();
</script>
