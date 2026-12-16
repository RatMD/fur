import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { Logo } from '../../index';

const meta = {
    title: 'Branding/Logo',
    component: Logo,
    args: { size: 84, variant: 'rat' },
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Rat: Story = {};

export const Pytes: Story = { args: { variant: 'pytes' } };

export const Custom: Story = { args: { size: 120, colour: 'var(--color-info)' } };
