import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { variants, brands } from '../../colors';
import TextLink from './TextLink.vue';

const meta = {
    title: 'Components/TextLink',
    component: TextLink,

    parameters: {
        docs: { description: { component: 'Underlined text link for inline navigation.' } },
    },

    args: { href: 'https://rat.md/projects' },

    render: (args) => ({
        components: { TextLink },
        setup: () => ({ args }),
        template: '<TextLink v-bind="args">Browse projects</TextLink>',
    }),
} satisfies Meta<typeof TextLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Colors: Story = {
    render: () => ({
        components: { TextLink },
        setup: () => ({ colors: [...variants, ...brands] }),

        template: `
            <div class="flex flex-wrap gap-5">
                <TextLink v-for="name in colors" :key="name" href="#colors" :variant="name">
                    {{ name }}
                </TextLink>
            </div>
        `,
    }),
};
