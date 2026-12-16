import type { Variant } from '../../colors';
import type { StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { ref, useId } from 'vue';

import { variants } from '../../colors';
import { Checkbox } from './index';

type Args = { variant: Variant; disabled: boolean };

export default {
    title: 'Form/Checkbox',
    component: Checkbox,

    args: { variant: 'secondary', disabled: false },

    argTypes: { variant: { control: 'select', options: variants } },

    render: (args: Args) => ({
        components: { Checkbox },
        setup: () => ({ args, model: ref(false), id: useId() }),
        template: '<Checkbox v-model="model" v-bind="args">Include prereleases</Checkbox>',
    }),
};

type Story = StoryObj<Partial<Args>>;

export const Default: Story = {
    play: async ({ canvas, userEvent }) => {
        const field = canvas.getByRole('checkbox');

        field.focus();
        await userEvent.keyboard('[Space]');
        await expect(field).toBeChecked();
        await userEvent.keyboard('[Space]');
        field.blur();
    },
};

export const Disabled: Story = { args: { disabled: true } };

export const Variants: Story = {
    render: () => ({
        components: { Checkbox },
        setup: () => ({ variants }),

        template: `
            <div class="flex flex-wrap gap-5">
                <Checkbox v-for="name in variants" :key="name" :variant="name" :model-value="true">
                    {{ name }}
                </Checkbox>
            </div>
        `,
    }),
};
