<template>
    <div
        :class="
            cn(
                'rat-header-menu-item',
                layout === 'mega' ? 'static is-hero' : 'relative',
                $props.class,
            )
        "
        @keydown.esc="dismiss">
        <slot />
    </div>
</template>

<script lang="ts">
import type { MenuLayout } from './context';
import type { HTMLAttributes, Slot } from 'vue';
export type NavigationMenuItemProps = { class?: HTMLAttributes['class']; layout?: MenuLayout };
export type NavigationMenuItemSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed, provide, useId, onBeforeUnmount } from 'vue';
import { cn } from '../../support/classNames';
import { useHeader } from '../header/useHeader';
import { itemKey } from './context';

defineSlots<NavigationMenuItemSlots>();
const props = withDefaults(defineProps<NavigationMenuItemProps>(), { layout: 'dropdown' });
const { active, megaId } = useHeader();
const id = useId();
const open = computed(() => active.value === id);
/**
 * Open this disclosure or collapse it when already open.
 */
function toggle() {
    megaId.value = props.layout === 'mega' ? id : null;
    active.value = open.value ? null : id;
}
/**
 * Close only this disclosure and restore focus.
 * @param event
 */
function dismiss(event: KeyboardEvent) {
    if (!open.value) {
        return;
    }
    event.stopPropagation();
    active.value = null;
    document.getElementById(id + '-trigger')?.focus();
}
onBeforeUnmount(() => {
    if (open.value) {
        active.value = null;
    }
});
provide(itemKey, { id, open, layout: computed(() => props.layout), toggle });
</script>
