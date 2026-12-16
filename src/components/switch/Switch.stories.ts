import type { Variant } from '../../colors';
import type { StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { ref, useId } from 'vue';

import { variants } from '../../colors';
import { Switch } from './index';

type Args = { variant: Variant; disabled: boolean };

export default {
    title: 'Form/Switch',
    component: Switch,

    args: { variant: 'secondary', disabled: false },

    argTypes: { variant: { control: 'select', options: variants } },

    render: (args: Args) => ({
        components: { Switch },
        setup: () => ({ args, model: ref(false), id: useId() }),
        template: '<Switch v-model="model" v-bind="args">Automatic updates</Switch>',
    }),
};

type Story = StoryObj<Partial<Args>>;

export const Default: Story = {
    play: async ({ canvas, userEvent }) => {
        const field = canvas.getByRole('switch');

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
        components: { Switch },
        setup: () => ({ variants }),

        template: `
            <div class="flex flex-wrap gap-5">
                <Switch v-for="name in variants" :key="name" :variant="name" :model-value="true">
                    {{ name }}
                </Switch>
            </div>
        `,
    }),
};
