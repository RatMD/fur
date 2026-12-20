import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons, useGlobals } from 'storybook/preview-api';
import { nextTick, onBeforeUnmount, ref, useTemplateRef } from 'vue';
import { ColorToggle } from '../../index';

const meta = {
    title: 'Components/ColorToggle',
    component: ColorToggle,
    args: { modelValue: false },
    argTypes: { modelValue: { control: false } },
    render: () => {
        const [globals, updateGlobals] = useGlobals();
        return {
            components: { ColorToggle },
            setup() {
                const channel = addons.getChannel();
                const dark = ref(globals.theme === 'dark');
                const control = useTemplateRef<InstanceType<typeof ColorToggle>>('control');
                let revision = 0;

                /**
                 * Follow changes made in the Storybook toolbar.
                 * @param event Updated Storybook globals.
                 */
                function sync({ globals }: { globals: Record<string, string> }) {
                    revision++;
                    dark.value = globals.theme === 'dark';
                }

                /**
                 * Animate locally before the global theme change remounts the docs canvas.
                 * @param value Whether to activate dark mode.
                 * @returns A promise that settles after the switch finishes moving.
                 */
                async function toggle(value: boolean) {
                    const current = ++revision;
                    dark.value = value;
                    await nextTick();

                    const button: HTMLElement | undefined = control.value?.$el;
                    const transitions = button?.getAnimations({ subtree: true }) ?? [];
                    await Promise.allSettled(transitions.map((animation) => animation.finished));
                    if (current === revision && button?.isConnected) {
                        updateGlobals({ theme: value ? 'dark' : 'light' });
                    }
                }

                channel.on(GLOBALS_UPDATED, sync);
                onBeforeUnmount(() => {
                    revision++;
                    channel.off(GLOBALS_UPDATED, sync);
                });
                return { dark, toggle };
            },
            template:
                '<ColorToggle ref="control" :model-value="dark" @update:model-value="toggle" />',
        };
    },
} satisfies Meta<typeof ColorToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
