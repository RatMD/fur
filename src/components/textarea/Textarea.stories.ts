import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { ref } from 'vue';

import { Textarea } from './index';

const meta = {
    title: 'Form/Textarea',
    component: Textarea,

    args: { rows: 4, modelValue: '' },

    render: (args) => ({
        components: { Textarea },
        setup: () => ({ args, value: ref(args.modelValue) }),

        template: `
            <label class="block max-w-lg">
                Release notes
                <Textarea v-bind="args" v-model="value" placeholder="What changed?" />
            </label>
        `,
    }),
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvas, userEvent }) => {
        const el = canvas.getByRole('textbox');

        await userEvent.type(el, 'One{Enter}Two');
        await expect(el).toHaveValue('One\nTwo');
        await userEvent.clear(el);
        el.blur();
    },
};

export const Disabled: Story = {
    args: { modelValue: 'Published', disabled: true } as Story['args'],
};

export const Invalid: Story = { args: { 'aria-invalid': 'true' } as Story['args'] };
