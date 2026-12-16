import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconSearch, IconArrowRight, IconBrandGithubFilled } from '@tabler/icons-vue';
import { expect } from 'storybook/test';

import { variants } from '../../colors';
import Button from './Button.vue';

const choices = [...variants, 'outline', 'ghost'];

const meta = {
    title: 'Components/Button',
    component: Button,

    args: {
        variant: 'primary',
        size: 'md',
        loading: false,
        soft: false,
        disabled: false,
        label: 'Read docs',
    },

    argTypes: {
        variant: { control: 'select', options: choices },
        size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
    render: (args) => ({
        components: { Button },
        setup: () => ({ args, choices }),

        template: `
            <div class="flex flex-wrap gap-3">
                <Button v-for="name in choices" :key="name" v-bind="args" :label="name" :variant="name" />
            </div>
        `,
    }),
};

export const Soft: Story = { ...Variants, args: { soft: true } };

export const Sizes: Story = {
    render: () => ({
        components: { Button },

        template: `
            <div class="flex items-center gap-3">
                <Button size="sm">Small</Button>
                <Button>Medium</Button>
                <Button size="lg">Large</Button>
            </div>
        `,
    }),
};

export const LeftIcon: Story = { args: { iconLeft: IconSearch, label: 'Search' } };

export const RightIcon: Story = { args: { iconRight: IconArrowRight } };

export const Disabled: Story = {
    args: { disabled: true, iconRight: IconArrowRight },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('button')).toBeDisabled();
    },
};

export const Loading: Story = {
    args: { loading: true },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    },
};

export const LoadingRight: Story = { args: { loading: true, iconRight: IconArrowRight } };

export const LoadingLeft: Story = { args: { loading: true, iconLeft: IconSearch } };

export const Menu: Story = {
    args: {
        size: 'sm',
        label: 'Search',
        icon: IconSearch,
        variant: 'secondary',
        shortcut: 'Ctrl + K',
        compactOnMobile: true,
    },
};

export const Social: Story = {
    render: () => ({
        components: { Button, IconBrandGithubFilled },

        template: `
            <Button
                href="https://github.com/RatMD"
                variant="ghost"
                size="sm"
                icon-only
                aria-label="GitHub"
                hover-color="#0969da"
            >
                <IconBrandGithubFilled :size="21" />
            </Button>
        `,
    }),
};

export const TailwindOverrides: Story = {
    args: {
        class: 'bg-info text-white px-8 py-2 rounded-full hover:bg-danger',
        label: 'Custom button',
    },

    play: async ({ canvas }) => {
        const el = canvas.getByRole('button');

        await expect(el).toHaveClass(
            'bg-info',
            'text-white',
            'px-8',
            'py-2',
            'rounded-full',
            'hover:bg-danger',
        );

        // Overrides replace conflicting defaults and preserve the layout utilities.
        for (const utility of [
            'px-5',
            'py-[11px]',
            'rounded-none',
            'bg-[color:var(--fill)]',
            'text-[color:var(--fur-ink)]',
            'hover:bg-[color:var(--button-colour,var(--fur-hover))]',
        ]) {
            await expect(el).not.toHaveClass(utility);
        }

        await expect(el).toHaveClass('inline-flex', 'items-center');
    },
};
