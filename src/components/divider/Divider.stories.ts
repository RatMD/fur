import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { Divider } from '../../index';

const meta = {
    title: 'Components/Divider',
    component: Divider,
    render: (args) => ({
        components: { Divider },
        setup: () => ({ args }),
        template: `<Divider v-bind="args"/>`,
    }),
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = { args: { orientation: 'vertical' } };
