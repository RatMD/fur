<template>
    <nav
        :class="
            cn('rat-submenu-columns rat-examples-panel grid grid-cols-2 bg-white', $props.class)
        "
        :aria-label="label">
        <div
            v-for="(column, index) in columns"
            :key="index"
            class="rat-submenu-column not-first:border-l not-first:border-solid not-first:border-l-[#e1e6e2] [&_a]:py-2 [&_a]:px-4 [&_a]:text-[13px]">
            <SubMenu
                :items="column"
                :label="`${label}: column ${index + 1}`"
                @select="emit('select')" />
        </div>
    </nav>
</template>

<script lang="ts">
import type { HeaderLink } from './types';
import type { HTMLAttributes } from 'vue';

export type SubMenuColumnsProps = {
    class?: HTMLAttributes['class'];
    columns: HeaderLink[][];
    label: string;
};

export type SubMenuColumnsEmits = { select: [] };
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import SubMenu from './SubMenu.vue';

defineProps<SubMenuColumnsProps>();
const emit = defineEmits<SubMenuColumnsEmits>();
</script>
