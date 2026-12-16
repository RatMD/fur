import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { computed, ref } from 'vue';
import {
    Preview,
    PreviewHeader,
    PreviewTabs,
    PreviewTitle,
    PreviewActions,
    PreviewContent,
    PreviewSource,
    PreviewSettings,
    Button,
    Source,
    CopyButton,
} from '../../index';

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
const example = `<Preview v-bind="args" :color-scheme="scheme" v-slot="{value}">
    <PreviewHeader>
        <PreviewTabs />
        <CopyButton :source="source" label="source code" />
        <PreviewTitle>Button</PreviewTitle>
        <PreviewActions v-if="picker">
            <select v-model="variant" aria-label="Button color">
                <option>primary</option>
                <option>secondary</option>
                <option>success</option>
            </select>
        </PreviewActions>
    </PreviewHeader>
    <PreviewContent class="p-6"><Button :variant="variant">Read docs</Button></PreviewContent>
    <PreviewSource><Source v-if="value === 'source'" :source="source" language="vue" /></PreviewSource>
    <PreviewSettings v-if="settings" label="Button settings">
        <template #actions><button type="button" @click="variant = 'primary'">Reset</button></template>
        Selected color: {{ variant }}
    </PreviewSettings>
</Preview>`;

const meta = {
    title: 'Components/Preview',
    component: Preview,
    parameters: {
        docs: {
            description: {
                component:
                    'PreviewTabs switches between PreviewContent and PreviewSource while keeping your example mounted. PreviewActions accepts any controls. Add PreviewSettings for a responsive sidebar. Its actions slot sits next to the label.',
            },
            source: {
                code: `<template>
    ${example.replace(' v-bind="args" :color-scheme="scheme"', '').replace(' v-if="settings"', '').replace(' v-if="picker"', '').replaceAll('\n', '\n    ')}
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import {
    Button, CopyButton, Source, Preview, PreviewHeader, PreviewTabs, PreviewTitle,
    PreviewActions, PreviewContent, PreviewSource, PreviewSettings
} from '@rat.md/fur';

const variant = ref('primary');
const source = computed(() => '<Button variant="' + variant.value + '">Read docs</Button>');
</script>`,
            },
        },
    },
    args: { label: 'Button example' },
    render: (args, context) => ({
        components: {
            Preview,
            PreviewHeader,
            PreviewTabs,
            PreviewTitle,
            PreviewActions,
            PreviewContent,
            PreviewSource,
            PreviewSettings,
            Button,
            Source,
            CopyButton,
        },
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

        await userEvent.click(source);
        await expect(source).toHaveAttribute('aria-selected', 'true');

        // Leave the live example visible after the interaction test.
        await userEvent.click(canvas.getByRole('tab', { name: 'Preview' }));
    },
};

export const Actions: Story = { parameters: { picker: true, settings: true } };
export const Picker: Story = { parameters: { picker: true } };
