import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { PageHeader, PageHeaderTitle, PageHeaderDescription, Eyebrow } from '../../index';

const example = `<PageHeader v-bind="args">
    <Eyebrow class="mb-3 text-[#b6c6bf]">Developer resources</Eyebrow>
    <PageHeaderTitle>Documentation</PageHeaderTitle>
    <PageHeaderDescription>Guides, examples and API references for rat.md projects.</PageHeaderDescription>
</PageHeader>`;

const meta = {
    title: 'Partials/PageHeader',
    component: PageHeader,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Place an Eyebrow, a title and optional description inside the header. Supply heading-id on the frame for a stable anchor. PageHeaderTitle adds a colored dot by default. Set :dot="false" for a title with its own punctuation.',
            },
            source: {
                code: example.replace(' v-bind="args"', ''),
            },
        },
    },
    args: { edge: true },
    render: (args) => ({
        components: { PageHeader, PageHeaderTitle, PageHeaderDescription, Eyebrow },
        setup: () => ({ args }),
        template: example,
    }),
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Documentation: Story = {};

const blog = `<PageHeader>
    <Eyebrow class="mb-3 text-[#b6c6bf]">Notes from the nest</Eyebrow>
    <PageHeaderTitle :dot="false">What’s new?</PageHeaderTitle>
</PageHeader>`;
export const Blog: Story = {
    parameters: { docs: { source: { code: blog } } },
    render: () => ({ components: { PageHeader, PageHeaderTitle, Eyebrow }, template: blog }),
};
