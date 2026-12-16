import type { StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { ref } from 'vue';

import Input from './Input.vue';

const meta = {
    title: 'Form/Input',
    component: Input,

    parameters: {
        docs: {
            description: {
                component: 'Use v-model for text or numeric input. Always provide a visible label.',
            },
        },
    },

    args: { modelValue: '', disabled: false, type: 'text' },

    render: (args: {
        modelValue: string;
        disabled?: boolean;
        type?: string;
        'aria-invalid'?: 'true' | 'false';
    }) => ({
        components: { Input },
        setup: () => ({ args, value: ref(args.modelValue) }),

        template: `
            <label class="block max-w-sm">
                Package name
                <Input
                    v-model="value"
                    :type="args.type"
                    :disabled="args.disabled"
                    :aria-invalid="args['aria-invalid']"
                />
            </label>
        `,
    }),
};

export default meta;

type Story = StoryObj<{
    modelValue?: string;
    disabled?: boolean;
    type?: string;
    'aria-invalid'?: 'true' | 'false';
}>;

export const Text: Story = {
    play: async ({ canvas, userEvent }) => {
        const input = canvas.getByRole('textbox', { name: 'Package name' });

        await userEvent.type(input, 'rat.select');
        await expect(input).toHaveValue('rat.select');
        await userEvent.clear(input);
        input.blur();
    },
};

export const Disabled: Story = {
    args: { modelValue: 'rat.select', disabled: true },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('textbox')).toBeDisabled();
    },
};

export const Valid: Story = {
    args: { modelValue: 'rat.select', 'aria-invalid': 'false' },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false');
    },
};

export const Invalid: Story = {
    args: { modelValue: 'rat.', 'aria-invalid': 'true' },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    },
};
