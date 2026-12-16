import type { Meta, StoryObj } from '@storybook/vue3-vite';

import SiteLogo from './SiteLogo.vue';

const meta = {
    title: 'Partials/SiteLogo',
    component: SiteLogo,

    parameters: {
        docs: {
            description: {
                component:
                    'The yellow plane follows the header width. Edge alignment rotates the prefix, mark and suffix together along the left edge.',
            },
        },
    },

    args: { src: './rat.svg', href: 'https://rat.md', alignment: 'standard', suffix: '.md' },

    render: (args) => ({
        components: { SiteLogo },
        setup: () => ({ args }),

        template: `
            <div class="relative bg-rat-ink h-52" style="--rat-logo-width: min(100%, 620px)">
                <SiteLogo v-bind="args" />
            </div>
        `,
    }),
} satisfies Meta<typeof SiteLogo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Website: Story = {};

export const Docs: Story = {
    args: {
        prefix: 'docs.',
        alignment: 'edge',
        href: 'https://docs.rat.md',
        label: 'Documentation',
    },
};

export const VitePress: Story = { args: { colour: '#53d7bd' } };
