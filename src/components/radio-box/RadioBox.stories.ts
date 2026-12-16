import type { Variant } from '../../colors';
import type { StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { ref, useId } from 'vue';

import { variants } from '../../colors';
import { RadioBox } from './index';

type Args = { variant: Variant; disabled: boolean };

export default {
    title: 'Form/RadioBox',
    component: RadioBox,

    args: { variant: 'secondary', disabled: false },

    argTypes: { variant: { control: 'select', options: variants } },

    render: (args: Args) => ({
        components: { RadioBox },
        setup: () => ({ args, model: ref('stable'), id: useId() }),

        template: `
            <div class="flex flex-wrap gap-6">
                <RadioBox v-model="model" :name="id" value="stable" v-bind="args">Stable</RadioBox>
                <RadioBox v-model="model" :name="id" value="next" v-bind="args">Next</RadioBox>
            </div>
        `,
    }),
};

type Story = StoryObj<Partial<Args>>;

export const Default: Story = {
    play: async ({ canvas, userEvent }) => {
        const field = canvas.getByRole('radio', { name: 'Stable' });

        field.focus();
        await userEvent.keyboard('{ArrowRight}');
        await expect(canvas.getByRole('radio', { name: 'Next' })).toBeChecked();
        await userEvent.keyboard('{ArrowLeft}');
        field.blur();
    },
};

export const Disabled: Story = { args: { disabled: true } };

export const Variants: Story = {
    render: () => ({
        components: { RadioBox },
        setup: () => ({ variants }),

        template: `
            <div class="flex flex-wrap gap-5">
                <RadioBox
                    v-for="name in variants"
                    :key="name"
                    :variant="name"
                    :value="name"
                    :model-value="name"
                >
                    {{ name }}
                </RadioBox>
            </div>
        `,
    }),
};
