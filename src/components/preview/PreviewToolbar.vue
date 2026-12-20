<template>
    <PreviewHeader>
        <PreviewTabs />
        <CopyButton class="rat-preview-control" :source="source" label="source code" />
        <PreviewActions>
            <slot />
            <PopoverRoot>
                <PopoverTrigger as-child>
                    <button
                        type="button"
                        class="rat-preview-control palette"
                        :aria-label="'Preview theme: ' + palette">
                        <IconBrush :size="14" aria-hidden="true" />
                        <span>Theme:</span>
                        {{ palette }}
                        <IconChevronDown class="chevron" :size="12" aria-hidden="true" />
                    </button>
                </PopoverTrigger>
                <PopoverContent class="rat-preview-options" label="Preview theme">
                    <PopoverArrow />
                    <PopoverClose v-for="name in ['rat', 'pytes']" :key="name" as-child>
                        <button
                            type="button"
                            :aria-pressed="palette === name"
                            @click="palette = name">
                            <i :class="name" aria-hidden="true"></i>
                            {{ name }}
                            <IconCheck v-if="palette === name" :size="14" aria-hidden="true" />
                        </button>
                    </PopoverClose>
                </PopoverContent>
            </PopoverRoot>
            <Button
                variant="ghost"
                size="sm"
                icon-only
                class="rat-preview-control"
                :aria-label="
                    scheme === 'dark'
                        ? 'Switch preview to light mode'
                        : 'Switch preview to dark mode'
                "
                :icon="scheme === 'dark' ? IconMoon : IconSun"
                @click="scheme = scheme === 'dark' ? 'light' : 'dark'" />
        </PreviewActions>
    </PreviewHeader>
</template>

<script lang="ts">
type PreviewToolbarProps = { source: string };
</script>

<script lang="ts" setup>
import { IconBrush, IconCheck, IconChevronDown, IconMoon, IconSun } from '@tabler/icons-vue';
import { Button } from '../button';
import {
    PopoverRoot,
    PopoverTrigger,
    PopoverContent,
    PopoverArrow,
    PopoverClose,
} from '../popover';
import CopyButton from '../source/CopyButton.vue';
import PreviewActions from './PreviewActions.vue';
import PreviewHeader from './PreviewHeader.vue';
import PreviewTabs from './PreviewTabs.vue';

defineProps<PreviewToolbarProps>();
const scheme = defineModel<'light' | 'dark'>('scheme', { required: true });
const palette = defineModel<'rat' | 'pytes'>('palette', { required: true });
</script>
