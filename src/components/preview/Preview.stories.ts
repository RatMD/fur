import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { computed, ref } from 'vue';
import { Button, Preview, PreviewSettings } from '../../index';

/**
 * Share one color between the live button and its source.
 * @param picker
 * @param settings
 * @returns The example state and matching source.
 */
function state(picker: boolean, settings: boolean) {
    const variant = ref('primary');
    const source = computed(() => '<Button variant="' + variant.value + '">Read docs</Button>');
    return { variant, source, picker, settings };
}
const example = `<Preview v-bind="args" :color-scheme="scheme" :source="source">
    <div class="p-6"><Button :variant="variant">Read docs</Button></div>
    <template #actions v-if="picker">
        <select v-model="variant" aria-label="Button color">
            <option>primary</option>
            <option>secondary</option>
            <option>success</option>
        </select>
    </template>
    <template #settings v-if="settings">
        <PreviewSettings label="Button settings">
            <template #actions><button type="button" @click="variant = 'primary'">Reset</button></template>
            Selected color: {{ variant }}
        </PreviewSettings>
    </template>
</Preview>`;

const meta = {
    title: 'Components/Preview',
    component: Preview,
    parameters: {
        docs: {
            description: {
                component:
                    'Pass source to add the Preview and Source tabs, copy button, theme picker and colour mode switch. Use the actions and settings slots for extra controls. Omit source to compose a custom layout with PreviewHeader and PreviewContent.',
            },
            source: {
                code: `<template>
    ${example.replace(' v-bind="args" :color-scheme="scheme"', '').replace(' v-if="settings"', '').replace(' v-if="picker"', '').replaceAll('\n', '\n    ')}
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { Button, Preview, PreviewSettings } from '@rat.md/fur';

const variant = ref('primary');
const source = computed(() => '<Button variant="' + variant.value + '">Read docs</Button>');
</script>`,
            },
        },
    },
    args: { label: 'Button example' },
    render: (args, context) => ({
        components: { Preview, PreviewSettings, Button },
        setup: () => ({
            args,
            scheme: context.globals.theme ?? 'light',
            ...state(context.parameters.picker === true, context.parameters.settings === true),
        }),
        template: example,
    }),
} satisfies Meta<typeof Preview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
    play: async ({ canvas, userEvent }) => {
        const source = canvas.getByRole('tab', { name: 'Source' });

        const picker = canvas.getByRole('button', { name: 'Preview theme: rat' });
        await userEvent.click(picker);
        await userEvent.click(await canvas.findByRole('button', { name: 'pytes' }));
        await expect(picker).toHaveAccessibleName('Preview theme: pytes');
        await userEvent.click(picker);
        await userEvent.click(await canvas.findByRole('button', { name: 'rat' }));
        const mode = canvas.getByRole('button', { name: /Switch preview to/ });
        const before = mode.getAttribute('aria-label');
        await userEvent.click(mode);
        await expect(mode).not.toHaveAttribute('aria-label', before);
        await userEvent.click(mode);
        await userEvent.click(source);
        await expect(source).toHaveAttribute('aria-selected', 'true');

        // Leave the live example visible after the interaction test.
        await userEvent.click(canvas.getByRole('tab', { name: 'Preview' }));
    },
};

export const Actions: Story = { parameters: { picker: true, settings: true } };
export const Picker: Story = { parameters: { picker: true } };
