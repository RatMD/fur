import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { LogoLink } from '../../index';

const meta = {
    title: 'Branding/LogoLink',
    component: LogoLink,
    args: { variant: 'rat' },
} satisfies Meta<typeof LogoLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Rat: Story = {};

export const Pytes: Story = { args: { variant: 'pytes' } };

export const Initiative: Story = { args: { variant: 'pytes-initiative' } };
