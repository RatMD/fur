import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconBolt } from '@tabler/icons-vue';

import Eyebrow from './Eyebrow.vue';

const meta = {
    title: 'Components/Eyebrow',
    component: Eyebrow,

    parameters: { docs: { description: { component: 'Short, optional cue above a heading.' } } },

    args: { mark: true },

    render: (args) => ({
        components: { Eyebrow },
        setup: () => ({ args }),
        template: '<Eyebrow v-bind="args">Notes from the nest</Eyebrow>',
    }),
} satisfies Meta<typeof Eyebrow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithMark: Story = {};

export const CustomMark: Story = { args: { mark: '#', markColour: 'var(--color-info)' } };

export const Icon: Story = { args: { icon: IconBolt, markColour: 'var(--color-warning)' } };
