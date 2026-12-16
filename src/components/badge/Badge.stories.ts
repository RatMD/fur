import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconBolt, IconArrowUpRight } from '@tabler/icons-vue';

import { variants } from '../../colors';
import { Badge } from './index';

const meta = {
    title: 'Components/Badge',
    component: Badge,

    args: { variant: 'primary', size: 'md', soft: false },

    argTypes: { variant: { options: variants, control: 'select' } },

    render: (args) => ({
        components: { Badge },
        setup: () => ({ args }),
        template: '<Badge v-bind="args">Releases</Badge>',
    }),
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
    render: () => ({
        components: { Badge },

        template: `
            <div class="flex items-center gap-3">
                <Badge size="sm">Small</Badge>
                <Badge>Medium</Badge>
                <Badge size="lg">Large</Badge>
            </div>
        `,
    }),
};

export const Variants: Story = {
    render: (args) => ({
        components: { Badge },
        setup: () => ({ args, variants }),

        template: `
            <div class="flex flex-wrap gap-3">
                <Badge v-for="name in variants" :key="name" v-bind="args" :variant="name">
                    {{ name }}
                </Badge>
            </div>
        `,
    }),
};

export const Soft: Story = { ...Variants, args: { soft: true } };

export const Links: Story = { ...Variants, args: { href: 'https://rat.md/projects' } };

export const SoftLinks: Story = {
    ...Variants,
    args: { href: 'https://rat.md/projects', soft: true },
};

export const LeftIcon: Story = { args: { iconLeft: IconBolt, variant: 'success', counter: 12 } };

export const RightIcon: Story = { args: { iconRight: IconArrowUpRight, variant: 'info' } };

export const Counters: Story = {
    render: () => ({
        components: { Badge },

        template: `
            <div class="flex items-center gap-3">
                <Badge :counter="0">Issues</Badge>
                <Badge variant="danger" counter="99+" />
                <Badge variant="secondary" :counter="24" soft>Updates</Badge>
            </div>
        `,
    }),
};
