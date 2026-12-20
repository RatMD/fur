<template>
    <Transition
        enter-active-class="motion-safe:transition duration-280"
        leave-active-class="motion-safe:transition duration-280"
        enter-from-class="opacity-0 -translate-y-[9px]"
        leave-to-class="opacity-0 -translate-y-[9px]">
        <div
            v-if="open"
            :id="id"
            :aria-labelledby="id + '-trigger'"
            :class="
                cn(
                    layout === 'mega'
                        ? 'rat-mega-panel'
                        : [
                              'rat-header-dropdown absolute top-[calc(100%_+_6px)] left-0 z-5 w-[220px]',
                              'max-w-[calc(100vw_-_32px)] shadow-[7px_7px_#0003] before:absolute before:-top-2',
                              'before:left-6.5 before:w-4 before:h-4 before:rotate-45 before:bg-white',
                              'before:transition-[background-color] before:duration-280',
                              '[&:has(>a:first-child:where([data-highlight]),>:where(.rat-submenu)_>_a:first-child:where([data-highlight]))::before]:bg-[color:var(--header-highlight-surface,#e9eeeb)]',
                              '[&:has(>a:first-child:is(:hover,:focus-visible,[aria-current=page]))::before]:bg-[color:var(--header-hover-surface,color-mix(in_srgb,var(--primary-on-light)_9%,white))]',
                              '[&:has(.rat-submenu_>_a:first-child:is(:hover,:focus-visible,[aria-current=page]))::before]:bg-[color:var(--header-hover-surface)]',
                              '[&_nav]:relative max-[1051px]:static! max-[1051px]:w-full max-[1051px]:max-w-none',
                              'max-[1051px]:shadow-none max-[1051px]:mb-3 max-[1051px]:before:hidden',
                              'motion-reduce:before:transition-none',
                              { 'is-columns': layout === 'columns' },
                              layout === 'columns' && [
                                  '[&:has(.rat-submenu-column:first-child_a:first-child:where([data-highlight]))::before]:bg-[color:var(--header-highlight-surface,#e9eeeb)]',
                                  'left-auto right-0 w-[360px] before:left-auto before:right-10.5',
                                  '[&:has(.rat-submenu-column:first-child_a:is(:hover,:focus-visible,[aria-current=page]))::before]:bg-white',
                                  '[&:has(.rat-submenu-column:last-child_a:first-child:is(:hover,:focus-visible,[aria-current=page]))::before]:bg-[color:var(--header-hover-surface)]',
                              ],
                              'bg-white text-[#202628]',
                          ],
                    $props.class,
                )
            ">
            <slot />
        </div>
    </Transition>
</template>

<script lang="ts">
import type { HTMLAttributes, Slot } from 'vue';

export type NavigationMenuContentProps = { class?: HTMLAttributes['class'] };
export type NavigationMenuContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { provide } from 'vue';
import { cn } from '../../support/classNames';
import { contentKey, useItem } from './context';
provide(contentKey, true);
defineProps<NavigationMenuContentProps>();
defineSlots<NavigationMenuContentSlots>();
const { id, open, layout } = useItem();
</script>
