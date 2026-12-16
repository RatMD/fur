import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';

import { Tabs, TabsList, TabsTrigger, TabsActions, TabsContent, Badge } from '../../index';

const example = `<Tabs v-bind="args" default-value="overview">
    <TabsList label="Documentation">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="install">Installation</TabsTrigger>
        <TabsTrigger value="api">API</TabsTrigger>
        <template #actions>
            <TabsActions><Badge soft>Vue 3</Badge></TabsActions>
        </template>
    </TabsList>
    <TabsContent value="overview" class="p-4">Explore the component library.</TabsContent>
    <TabsContent value="install" class="p-4">Install the Vue package.</TabsContent>
    <TabsContent value="api" class="p-4">Browse props and slots.</TabsContent>
</Tabs>`;

const meta = {
    title: 'Components/Tabs',
    component: Tabs,
    parameters: {
        docs: {
            description: {
                component:
                    'Give each trigger and panel the same value. Set default-value for the first render or use v-model to control selection. Arrow keys, Home and End move focus. In manual mode use Enter or Space to select. Put extra controls in the actions slot outside the tab list.',
            },
            source: {
                code: example.replace(' v-bind="args"', ''),
            },
        },
    },
    args: {},
    render: (args) => ({
        components: { Tabs, TabsList, TabsTrigger, TabsActions, TabsContent, Badge },
        setup: () => ({ args }),
        template: example,
    }),
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Navigation: Story = {
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('tab', { name: 'Overview' }));
        await userEvent.keyboard('{End}');
        await expect(canvas.getByRole('tab', { name: 'API' })).toHaveFocus();
        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Browse props');

        // Moving past the last tab wraps focus back to the first.
        await userEvent.keyboard('{ArrowRight}');
        await expect(canvas.getByRole('tab', { name: 'Overview' })).toHaveFocus();
    },
};

const manual = example
    .replace('v-bind="args"', 'activation-mode="manual"')
    .replace('value="install">Installation', 'value="install" disabled>Installation');

export const Manual: Story = {
    parameters: { docs: { source: { code: manual } } },
    render: () => ({
        components: { Tabs, TabsList, TabsTrigger, TabsActions, TabsContent, Badge },
        template: manual,
    }),
    play: async ({ canvas, userEvent }) => {
        const first = canvas.getByRole('tab', { name: 'Overview' });
        const last = canvas.getByRole('tab', { name: 'API' });
        await userEvent.click(first);
        await userEvent.keyboard('{ArrowRight}');
        await expect(last).toHaveFocus();
        await expect(first).toHaveAttribute('aria-selected', 'true');
        await userEvent.keyboard('{Enter}');
        await expect(last).toHaveAttribute('aria-selected', 'true');
        await expect(canvas.getByRole('tabpanel')).toHaveAttribute(
            'id',
            last.getAttribute('aria-controls'),
        );
        await userEvent.click(first);
    },
};
