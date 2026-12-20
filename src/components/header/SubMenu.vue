<template>
    <nav
        :class="cn('rat-submenu rat-nav-panel bg-white text-[#202628]', $props.class)"
        :aria-label="label"
        @keydown="navigate">
        <a
            v-for="item in items"
            :key="item.href"
            :href="item.href"
            :data-highlight="item.highlight || item.muted || undefined"
            :aria-current="item.current ? 'page' : undefined"
            :class="
                cn(
                    'block py-3.5 px-5.5',
                    dropdownLinkClasses,
                    '[&_>_span]:block [&_>_span]:transition-[transform] [&_>_span]:duration-280 [&_>_small]:block',
                    '[&_>_small]:transition-[transform] [&_>_small]:duration-280',
                    '[&:is(:hover,:focus-visible)_>_:is(span,small)]:[transform:translateX(4px)]',
                    'motion-reduce:[&_>_span]:transition-none',
                    'motion-reduce:[&_>_small]:transition-none',
                    { 'is-muted': item.muted },
                    (item.highlight || item.muted) && dropdownHighlightClass,
                )
            "
            @click="emit('select')">
            <span class="rat-nav-label">{{ item.label }}</span>
            <small class="text-[#65756e] text-[11px] font-normal" v-if="item.description">
                {{ item.description }}
            </small>
        </a>
    </nav>
</template>

<script lang="ts">
import type { HeaderLink } from './types';
import type { HTMLAttributes } from 'vue';

export type SubMenuProps = { class?: HTMLAttributes['class']; items: HeaderLink[]; label: string };

export type SubMenuEmits = { select: [] };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import { dropdownHighlightClass, dropdownLinkClasses } from '../navigation-menu/context';

defineProps<SubMenuProps>();
const emit = defineEmits<SubMenuEmits>();

/**
 * Move keyboard focus through the available links in this panel.
 * @param event
 */
function navigate(event: KeyboardEvent): void {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        return;
    }
    const links = Array.from(
        (event.currentTarget as HTMLElement).querySelectorAll<HTMLAnchorElement>('a'),
    );
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
        event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? links.length - 1
              : (index + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
    event.preventDefault();
    links[next]?.focus();
}
</script>
