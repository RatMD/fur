<template>
    <div
        :class="
            cn(
                'rat-source-code w-full min-w-0 max-w-full overflow-hidden',
                'bg-[color:var(--browser-bg,var(--surface))] text-[color:var(--browser-text,var(--foreground))]',
                '[&_pre]:min-w-full [&_pre]:w-max [&_pre]:m-0 [&_pre]:pr-6',
                '[&_pre]:bg-transparent! [&_pre]:text-inherit [&_pre]:[font:12px_/_1.85_var(--font-mono)]',
                '[&_pre]:[counter-reset:source-line] [&_code]:block [&_code]:p-0 [&_code]:bg-transparent!',
                '[&_code]:text-inherit [&_code]:[font:inherit] [&_code]:whitespace-pre [&_.line]:block',
                '[&_.line]:min-h-[1.85em] [&_.line::before]:sticky [&_.line::before]:left-[0]',
                '[&_.line::before]:inline-block [&_.line::before]:bg-[color:var(--browser-bg,var(--surface))]',
                '[&_.line::before]:w-[48px] [&_.line::before]:mr-5',
                '[&_.line::before]:pr-3',
                '[&_.line::before]:[border-right:1px_solid_var(--browser-divider,var(--border))]',
                '[&_.line::before]:text-[color:var(--browser-muted,var(--foreground-muted))]',
                '[&_.line::before]:text-right [&_.line::before]:select-none',
                '[&_.line::before]:[content:counter(source-line)]',
                '[&_.line::before]:[counter-increment:source-line]',
                {
                    'is-flush': flush,
                    'is-container': variant === 'container',
                    'no-numbers': !lineNumbers,
                },
                variant === 'container' && [
                    'box-border [--browser-bg:var(--surface-muted)] border border-solid',
                    'border-[color:var(--border)]',
                ],
                !lineNumbers && '[&_.line::before]:hidden',
                !lineNumbers && variant === 'container' && '[&_pre]:pl-5',
                flush && '[&_pre]:p-0',
                $props.class,
            )
        ">
        <div
            v-if="variant === 'container'"
            class="flex min-h-[42px] items-center justify-end gap-2 border-b border-solid border-[color:var(--border)] px-2 font-mono text-[11px] text-[color:var(--foreground-muted)]">
            {{ language }}
            <CopyButton :source="source" label="code" />
        </div>
        <ScrollArea
            class="rat-source-viewport w-full min-w-0 max-h-[var(--source-max-height,_420px)] overscroll-contain"
            orientation="both"
            :label="`Scrollable ${language} source code`">
            <div v-if="highlighted" v-html="highlighted" />
            <pre
                v-else><code><span v-for="(line, index) in source.split('\n')" :key="index" class="line">{{ line || '\u200b' }}</span></code></pre>
        </ScrollArea>
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type SourceProps = {
    plain?: boolean;
    class?: HTMLAttributes['class'];
    source: string;
    language?: string;
    flush?: boolean;
    variant?: 'compact' | 'container';
    lineNumbers?: boolean;
};
</script>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useFur } from '../../fur';
import { cn } from '../../support/classNames';
import ScrollArea from '../scroll-area/ScrollArea.vue';
import CopyButton from './CopyButton.vue';

const props = withDefaults(defineProps<SourceProps>(), {
    language: 'typescript',
    variant: 'compact',
    lineNumbers: true,
});
const { sourceCode } = useFur();
const highlighted = ref('');
let ready = false;
let revision = 0;

/**
 * Highlight the latest source while retaining a readable fallback.
 * @returns A promise that resolves after the latest highlight attempt.
 */
async function highlight(): Promise<void> {
    const current = ++revision;
    highlighted.value = '';
    if (!ready || !sourceCode || props.plain || !props.source) {
        return;
    }
    try {
        const html = await sourceCode(props.source, props.language);
        if (current === revision) {
            highlighted.value = html ?? '';
        }
    } catch {
        // Plain source remains available offline or if the highlighting chunk fails.
    }
}

watch(() => [props.source, props.language, props.plain], highlight);
onBeforeUnmount(() => {
    revision++;
    ready = false;
});
onMounted(() => {
    ready = true;
    void highlight();
});
</script>
