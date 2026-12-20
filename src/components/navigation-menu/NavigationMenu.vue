<template>
    <nav
        :class="
            cn(
                'rat-header-menu flex items-center gap-0.5',
                '[&:has(>_.rat-header-menu-item_>_.rat-nav-trigger:hover)_>_.rat-header-menu-item_>_.rat-nav-trigger:not(:hover)]:opacity-48',
                'max-[1051px]:[&_.rat-project-menu]:static max-[1051px]:[&_.rat-project-menu]:py-3',
                'max-[1051px]:[&_.rat-project-menu]:px-0 max-[1051px]:[&_.rat-project-menu]:bg-white',
                'max-[1051px]:[&_.rat-project-menu::after]:hidden',
                'max-[1051px]:[&_.rat-project-menu-scroll]:w-full',
                'max-[1051px]:[&_.rat-project-menu-scroll]:max-h-none max-[1051px]:flex-col',
                'max-[1051px]:items-stretch! max-[1051px]:gap-0',
                $props.class,
            )
        "
        :aria-label="label"
        ref="root"
        @focusout="blur">
        <slot>
            <NavigationMenuItem
                v-for="item in items"
                :key="item.id"
                :layout="
                    item.kind === 'hero' ? 'mega' : item.kind === 'columns' ? 'columns' : 'dropdown'
                ">
                <NavigationMenuLink
                    v-if="item.href"
                    :href="item.href"
                    :aria-current="item.active ? 'page' : undefined">
                    {{ item.label }}
                </NavigationMenuLink>
                <template v-else>
                    <NavigationMenuTrigger :aria-current="item.active ? 'true' : undefined">
                        {{ item.label }}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <SubHeroMenu
                            v-if="item.kind === 'hero'"
                            :label="labels?.projects"
                            :links-label="labels?.projectLinks"
                            :current-label="labels?.currentProject"
                            :items="item.projects ?? []"
                            :footer-links="item.footerLinks ?? []"
                            @select="close" />
                        <SubMenuColumns
                            v-else-if="item.kind === 'columns'"
                            :columns="item.columns ?? []"
                            :label="item.label"
                            @select="close" />
                        <SubMenu
                            v-else
                            :items="item.items ?? []"
                            :label="item.label"
                            @select="close" />
                    </NavigationMenuContent>
                </template>
            </NavigationMenuItem>
        </slot>
    </nav>
</template>

<script lang="ts">
import type { HeaderItem, HeaderLabels } from '../header/types';
import type { HTMLAttributes, Slot } from 'vue';
export type NavigationMenuProps = {
    class?: HTMLAttributes['class'];
    label?: string;
    items?: HeaderItem[];
    labels?: HeaderLabels;
};
export type NavigationMenuSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { ref, inject, onMounted, onBeforeUnmount } from 'vue';
import { cn } from '../../support/classNames';
import SubHeroMenu from '../header/SubHeroMenu.vue';
import SubMenu from '../header/SubMenu.vue';
import SubMenuColumns from '../header/SubMenuColumns.vue';
import { headerKey, provideHeader } from '../header/useHeader';
import NavigationMenuContent from './NavigationMenuContent.vue';
import NavigationMenuItem from './NavigationMenuItem.vue';
import NavigationMenuLink from './NavigationMenuLink.vue';
import NavigationMenuTrigger from './NavigationMenuTrigger.vue';

defineSlots<NavigationMenuSlots>();

withDefaults(defineProps<NavigationMenuProps>(), { label: 'Main navigation' });
const root = ref<HTMLElement>();
const parent = inject(headerKey, null);
const { close, active } = parent ?? provideHeader();
/**
 * Close the menu as focus leaves its navigation region.
 * @param event
 */
function blur(event: FocusEvent) {
    if (event.relatedTarget && !root.value?.contains(event.relatedTarget as Node)) {
        active.value = null;
    }
}
/**
 * Dismiss standalone menus on outside interactions.
 * @param event
 */
function outside(event: PointerEvent) {
    if (!root.value?.contains(event.target as Node)) {
        close();
    }
}
if (!parent) {
    onMounted(() => document.addEventListener('pointerdown', outside));
    onBeforeUnmount(() => document.removeEventListener('pointerdown', outside));
}
</script>
