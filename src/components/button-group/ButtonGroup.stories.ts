import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconBrandGithubFilled, IconBrandNpm } from '@tabler/icons-vue';

import { ButtonGroup, Button } from '../../index';

const meta = {
    title: 'Components/ButtonGroup',
    component: ButtonGroup,

    args: { compact: false },

    render: (args) => ({
        components: { ButtonGroup, Button },
        setup: () => ({ args }),

        template: `
            <ButtonGroup v-bind="args" label="Page">
                <Button>Previous</Button>
                <Button>Next</Button>
            </ButtonGroup>
        `,
    }),
} satisfies Meta<typeof ButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Spaced: Story = {};

export const Compact: Story = { args: { compact: true } };

export const SocialLinks: Story = {
    render: () => ({
        components: { ButtonGroup, Button },
        setup: () => ({
            links: [
                {
                    label: 'GitHub',
                    icon: IconBrandGithubFilled,
                    href: 'https://github.com/RatMD',
                    colour: '#0969da',
                },
                {
                    label: 'npm',
                    icon: IconBrandNpm,
                    href: 'https://www.npmjs.com/org/rat.md',
                    colour: '#cb3837',
                },
            ],
        }),
        template: `
            <ButtonGroup label="Social links" class="gap-1">
                <Button
                    v-for="link in links"
                    :key="link.href"
                    :href="link.href"
                    :icon="link.icon"
                    :aria-label="link.label"
                    :title="link.label"
                    :hover-color="link.colour"
                    variant="ghost"
                    size="sm"
                    icon-only
                />
            </ButtonGroup>
        `,
    }),
};
