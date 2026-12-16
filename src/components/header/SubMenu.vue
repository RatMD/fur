<template>
    <nav
        :class="cn('rat-submenu rat-nav-panel bg-white text-[#202628]', $props.class)"
        :aria-label="label"
        @keydown="navigate">
        <a
            v-for="item in items"
            :key="item.href"
            :href="item.href"
            :aria-current="item.current ? 'page' : undefined"
            :class="
                cn(
                    'block py-3.5 px-5.5 bg-white text-inherit no-underline text-[14px] font-semibold',
                    'leading-[20px] transition-[background-color,color] duration-180',
                    '[&:is(:hover,:focus-visible,[aria-current=page])]:bg-[color:var(--header-hover-surface)]',
                    '[&:is(:hover,:focus-visible,[aria-current=page])]:text-[color:var(--header-light-accent)]',
                    '[&_>_span]:block [&_>_span]:transition-[transform] [&_>_span]:duration-180 [&_>_small]:block',
                    '[&_>_small]:transition-[transform] [&_>_small]:duration-180',
                    '[&:is(:hover,:focus-visible)_>_:is(span,small)]:[transform:translateX(4px)]',
                    'motion-reduce:transition-none motion-reduce:[&_>_span]:transition-none',
                    'motion-reduce:[&_>_small]:transition-none',
                    { 'is-muted': item.muted },
                    item.muted && 'bg-[#e9eeeb]',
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
