import type { Meta, StoryObj } from '@storybook/vue3-vite';

import ScrollArea from './ScrollArea.vue';

const meta = {
    title: 'Components/ScrollArea',
    component: ScrollArea,

    parameters: {
        docs: {
            description: {
                component:
                    'Use a bounded height and provide an accessible region label. Native wheel and keyboard scrolling are preserved.',
            },
        },
    },

    args: { label: 'Release notes', orientation: 'vertical' },

    render: (args) => ({
        components: { ScrollArea },
        setup: () => ({ args }),

        template: `
            <ScrollArea
                v-bind="args"
                :tabindex="0"
                style="height: 180px; border: 1px solid var(--border)"
            >
                <p
                    v-for="n in 25"
                    :key="n"
                    class="px-4 py-3"
                    style="border-bottom: 1px solid var(--border)"
                >
                    Release 1.0.{{ 26 - n }}
                </p>
            </ScrollArea>
        `,
    }),
} satisfies Meta<typeof ScrollArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
