<template>
    <Floating
        ref="floating"
        :id="id"
        :anchor="anchor"
        :open="open"
        :side="side"
        :side-offset="sideOffset"
        @anchor-lost="close"
        role="dialog"
        tabindex="-1"
        :aria-label="label"
        :class="
            cn(
                'rat-popover w-80 rounded-none border-0 bg-[var(--fur-popover-surface)] text-[color:var(--foreground)] font-sans text-sm leading-6 wrap-anywhere',
                $props.class,
            )
        ">
        <div class="max-h-[calc(100dvh_-_20px)] overflow-auto p-5"><slot /></div>
    </Floating>
</template>

<script lang="ts">
import type { Side } from '../floating/position';
import type { HTMLAttributes, Slot } from 'vue';

export type PopoverContentProps = {
    label?: string;
    side?: Side;
    sideOffset?: number;
    class?: HTMLAttributes['class'];
};
export type PopoverContentSlots = { default?: Slot };
</script>

<script lang="ts" setup>
import { computed, useTemplateRef, watch } from 'vue';
import { cn } from '../../support/classNames';
import { Floating } from '../floating';
import { useLayer } from '../floating/context';

withDefaults(defineProps<PopoverContentProps>(), { side: 'bottom' });
defineSlots<PopoverContentSlots>();
const { id, open, anchor, setOpen } = useLayer('popover');
const floating = useTemplateRef<InstanceType<typeof Floating>>('floating');
const panel = computed(() => floating.value?.panel);

/**
 * Dismiss the popover through its root.
 */
const close = () => setOpen(false);

watch(
    [open, panel],
    ([visible, element], _, cleanup) => {
        if (!visible || !element) {
            return;
        }
        let restore = true;

        /**
         * Dismiss the popover without stealing focus from the new target.
         * @param event Pointer or focus event outside the panel.
         */
        function outside(event: Event) {
            if (
                !element?.contains(event.target as Node) &&
                !anchor.value?.contains(event.target as Node)
            ) {
                restore = false;
                close();
            }
        }

        /**
         * Dismiss the open layer when Escape is pressed.
         * @param event Keyboard event from the document.
         */
        function escape(event: KeyboardEvent) {
            if (event.key === 'Escape' && !event.defaultPrevented) {
                event.preventDefault();
                close();
            }
        }
        const first = element.querySelector<HTMLElement>(
            '[autofocus],button:enabled,input:enabled:not([type="hidden"]),select:enabled,textarea:enabled,a[href],[tabindex="0"]',
        );
        (first ?? element).focus({ preventScroll: true });
        document.addEventListener('keydown', escape);
        document.addEventListener('pointerdown', outside, true);
        document.addEventListener('focusin', outside);
        cleanup(() => {
            document.removeEventListener('keydown', escape);
            document.removeEventListener('pointerdown', outside, true);
            document.removeEventListener('focusin', outside);
            if (restore && anchor.value?.isConnected) {
                anchor.value.focus({ preventScroll: true });
            }
        });
    },
    { flush: 'post' },
);
</script>
