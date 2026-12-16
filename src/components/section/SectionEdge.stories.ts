import type { Meta, StoryObj } from '@storybook/vue3-vite';

import SectionEdge from './SectionEdge.vue';

const meta = {
    title: 'Partials/SectionEdge',
    component: SectionEdge,

    parameters: {
        docs: {
            description: {
                component:
                    'The edge is absolutely positioned. Set the section background on its containing element.',
            },
        },
    },

    args: { position: 'top', outline: false },

    render: (args) => ({
        components: { SectionEdge },
        setup: () => ({ args }),

        template: `
            <div style="padding-block: 64px">
                <div
                    style="
                        position: relative;
                        height: 100px;
                        --section-background: #53d7bd;
                        background: var(--section-background);
                    "
                >
                    <SectionEdge v-bind="args" />
                </div>
            </div>
        `,
    }),
} satisfies Meta<typeof SectionEdge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
