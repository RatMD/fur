import type { StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { ref } from 'vue';

import { Select } from '../../index';

const meta = {
    title: 'Form/Select',
    component: Select,

    args: { modelValue: 'select', disabled: false },

    render: (args: {
        modelValue: string;
        disabled?: boolean;
        type?: string;
        'aria-invalid'?: 'true' | 'false';
    }) => ({
        components: { Select },
        setup: () => ({ args, value: ref(args.modelValue) }),

        template: `
            <label class="block max-w-sm">
                Package
                <Select v-model="value" :disabled="args.disabled" :aria-invalid="args['aria-invalid']">
                    <option value="">Choose a package</option>
                    <option value="select">rat.select</option>
                    <option value="fur">Fur</option>
                </Select>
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

export const Default: Story = {
    play: async ({ canvas, userEvent }) => {
        const select = canvas.getByRole('combobox');

        await userEvent.selectOptions(select, 'fur');
        await expect(select).toHaveValue('fur');
        await userEvent.selectOptions(select, 'select');
        select.blur();
    },
};

export const Disabled: Story = {
    args: { modelValue: 'select', disabled: true },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('combobox')).toBeDisabled();
    },
};

export const Valid: Story = {
    args: { modelValue: 'select', 'aria-invalid': 'false' },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('combobox')).toHaveAttribute('aria-invalid', 'false');
    },
};

export const Invalid: Story = {
    args: { modelValue: '', 'aria-invalid': 'true' },

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    },
};
