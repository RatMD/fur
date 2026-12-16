import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { IconTerminal2, IconBrandVue } from '@tabler/icons-vue';
import {
    SourceCard,
    SourceCardHeader,
    SourceCardTitle,
    SourceCardActions,
    Source,
    SourceCardFooter,
    SourceCommand,
    CopyButton,
} from '../../index';

const source = `import { createLaikaApp }
  from '@rat.md/laika';

// OctoberCMS. With a Vue of its own.
createLaikaApp({
  resolve: /* your Vue pages */,
  setup: /* your Vue app */
});`;
const example = `<SourceCard v-bind="args">
    <SourceCardHeader>
        <SourceCardTitle><IconTerminal2 :size="17" /> a little bridge goes a long way</SourceCardTitle>
        <SourceCardActions>theme.ts <CopyButton :source="source" label="theme.ts" /></SourceCardActions>
    </SourceCardHeader>
    <Source :source="source" language="typescript" flush line-numbers />
    <SourceCardFooter>
        <SourceCommand source="npm install @rat.md/laika" />
    </SourceCardFooter>
</SourceCard>`;

const meta = {
    title: 'Components/SourceCard',
    component: SourceCard,
    parameters: {
        docs: {
            description: {
                component:
                    'Use SourceCard as a frame. Put any icon and title in the header, place the filename and CopyButton in SourceCardActions and render Source directly. SourceCommand adds a prompt and copies just the command. The footer is optional.',
            },
            source: {
                code: `<template>
    ${example.replace(' v-bind="args"', '').replaceAll('\n', '\n    ')}
</template>

<script lang="ts" setup>
import { IconTerminal2 } from '@tabler/icons-vue';
import {
    CopyButton, Source, SourceCard, SourceCardHeader, SourceCardTitle,
    SourceCardActions, SourceCardFooter, SourceCommand
} from '@rat.md/fur';

const source = ${JSON.stringify(source)};
</script>`,
            },
        },
    },
    args: { class: 'mx-auto max-w-2xl' },
    render: (args) => ({
        components: {
            SourceCard,
            SourceCardHeader,
            SourceCardTitle,
            SourceCardActions,
            Source,
            SourceCardFooter,
            SourceCommand,
            CopyButton,
            IconTerminal2,
        },
        setup: () => ({ args, source }),
        template: example,
    }),
} satisfies Meta<typeof SourceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Laika: Story = {};

const compact = `<SourceCard class="mx-auto max-w-2xl">
    <SourceCardHeader>
        <SourceCardTitle><IconBrandVue :size="17" /> Vue entry</SourceCardTitle>
        <SourceCardActions><CopyButton :source="source" label="Vue entry" /></SourceCardActions>
    </SourceCardHeader>
    <Source :source="source" language="typescript" flush line-numbers />
</SourceCard>`;
export const WithoutFooter: Story = {
    parameters: { docs: { source: { code: compact } } },
    render: () => ({
        components: {
            SourceCard,
            SourceCardHeader,
            SourceCardTitle,
            SourceCardActions,
            IconBrandVue,
            CopyButton,
            Source,
        },
        setup: () => ({
            source: "import { createApp } from 'vue';\nimport App from './App.vue';\n\ncreateApp(App).mount('#app');",
        }),
        template: compact,
    }),
};
