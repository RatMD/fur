import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { computed, ref } from 'vue';
import {
    SourceTabs,
    TabsList,
    TabsTrigger,
    TabsContent,
    SourceTabsActions,
    Source,
    CopyButton,
} from '../../index';

const commands = [
    { id: 'npm', label: 'npm', language: 'shellscript', source: 'npm install @rat.md/fur' },
    { id: 'pnpm', label: 'pnpm', language: 'shellscript', source: 'pnpm add @rat.md/fur' },
];

/**
 * Keep the copy action in sync with the selected example.
 * @param choices
 * @returns The snippets, selected tab and current snippet.
 */
function exampleState(choices: typeof commands) {
    const active = ref(choices[0]!.id);
    const current = computed(() => choices.find((item) => item.id === active.value) ?? choices[0]!);
    return { choices, active, current };
}
const example = `<SourceTabs v-model="active" v-slot="{ visible }">
    <TabsList label="Install Fur">
        <TabsTrigger v-for="item in choices" :key="item.id" :value="item.id">
            {{ item.label }}
        </TabsTrigger>
        <template #actions>
            <SourceTabsActions>
                {{ current.language }}
                <CopyButton :source="current.source" label="install command" />
            </SourceTabsActions>
        </template>
    </TabsList>
    <TabsContent v-for="item in choices" :key="item.id" :value="item.id">
        <Source :source="item.source" :language="item.language" :plain="!visible" flush />
    </TabsContent>
</SourceTabs>`;

const meta = {
    title: 'Components/SourceTabs',
    component: SourceTabs,
    parameters: {
        docs: {
            description: {
                component:
                    'Use the same tabs as any other view. SourceTabs adds the code frame and exposes visible so you can defer highlighting. Loop over your own snippets and bind the copy button to the current source.',
            },
            source: {
                code: `<template>
    ${example.replaceAll('\n', '\n    ')}
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { SourceTabs, SourceTabsActions, TabsList, TabsTrigger, TabsContent, Source, CopyButton } from '@rat.md/fur';

const choices = ${JSON.stringify(commands, null, 4)};
const active = ref('npm');
const current = computed(() => choices.find(item => item.id === active.value)!);
</script>`,
            },
        },
    },
    args: {},
    render: (args) => ({
        components: {
            SourceTabs,
            TabsList,
            TabsTrigger,
            TabsContent,
            SourceTabsActions,
            Source,
            CopyButton,
        },
        setup: () => ({ args, ...exampleState(commands) }),
        template: example.replace('<SourceTabs ', '<SourceTabs v-bind="args" '),
    }),
} satisfies Meta<typeof SourceTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Install: Story = {
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('tab', { name: 'npm' }));
        await userEvent.keyboard('{ArrowRight}');

        await expect(canvas.getByRole('tab', { name: 'pnpm' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
    },
};

export const Languages: Story = {
    render: () => ({
        components: {
            SourceTabs,
            TabsList,
            TabsTrigger,
            TabsContent,
            SourceTabsActions,
            Source,
            CopyButton,
        },
        setup: () =>
            exampleState([
                {
                    id: 'ts',
                    label: 'Typed',
                    language: 'typescript',
                    source: 'const count: number = 24;',
                },
                { id: 'js', label: 'Plain', language: 'javascript', source: 'const count = 24;' },
            ]),
        template: example.replace('Install Fur', 'Languages').replace('install command', 'example'),
    }),
};
