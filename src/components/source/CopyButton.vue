<template>
    <Tooltip
        :text="'Copy ' + label"
        :feedback="
            status === 'copied' ? 'Code copied' : status === 'failed' ? 'Copy failed' : undefined
        ">
        <Button
            :class="cn($props.class)"
            :data-copy-status="status"
            variant="ghost"
            size="sm"
            icon-only
            :aria-label="'Copy ' + label"
            @click="copy">
            <component
                :is="
                    status === 'copied'
                        ? IconClipboardCheck
                        : status === 'failed'
                          ? IconAlertCircle
                          : IconClipboard
                "
                :size="17"
                aria-hidden="true" />
        </Button>
    </Tooltip>
    <span class="sr-only" role="status">
        {{
            status === 'copied'
                ? 'Code copied.'
                : status === 'failed'
                  ? 'Clipboard unavailable. Select and copy the code manually.'
                  : ''
        }}
    </span>
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type CopyButtonProps = { class?: HTMLAttributes['class']; source: string; label: string };
</script>

<script lang="ts" setup>
import { IconClipboardCheck, IconClipboard, IconAlertCircle } from '@tabler/icons-vue';
import { ref, watch, onBeforeUnmount } from 'vue';
import { cn } from '../../support/classNames';
import Button from '../button/Button.vue';
import Tooltip from '../tooltip/Tooltip.vue';

const props = defineProps<CopyButtonProps>();
const status = ref<'idle' | 'copied' | 'failed'>('idle');
let timer: ReturnType<typeof setTimeout> | undefined;
let version = 0;

/**
 * Clear the feedback timer and discard pending copy results.
 */
function reset() {
    version++;
    clearTimeout(timer);
    status.value = 'idle';
}
watch(() => props.source, reset);
onBeforeUnmount(reset);

/**
 * Copy the source and briefly show whether it succeeded.
 * @returns A promise that settles after the clipboard attempt.
 */
async function copy() {
    reset();
    const request = version;
    let success = false;
    try {
        await navigator.clipboard.writeText(props.source);
        success = true;
    } catch {}
    if (request !== version) {
        return;
    }
    status.value = success ? 'copied' : 'failed';
    timer = setTimeout(reset, 2000);
}
</script>
