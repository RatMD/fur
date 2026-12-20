import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconAlertTriangle, IconCircleCheck, IconInfoCircle, IconX } from '@tabler/icons-vue';
import { expect } from 'storybook/test';
import { variants } from '../../colors';
import { Alert } from './index';

const meta = {
    title: 'Components/Alert',
    component: Alert,
    args: { title: 'Sandbox access', variant: 'info' },
    argTypes: {
        variant: { options: [...variants, 'note'], control: 'select' },
        icon: { control: false },
    },
    render: (args) => ({
        components: { Alert },
        setup: () => ({ args }),
        template:
            '<Alert v-bind="args">Use your sandbox credentials to test this endpoint.</Alert>',
    }),
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Note: Story = { args: { title: 'Note', variant: 'note' } };

export const Default: Story = {
    play: async ({ canvas }) => {
        const note = canvas.getByRole('note');
        await expect(note).toHaveTextContent('Sandbox access');
        await expect(note).toHaveTextContent('Use your sandbox credentials');
    },
};

export const WithIcons: Story = {
    render: () => ({
        components: { Alert },
        setup: () => ({ IconInfoCircle, IconCircleCheck, IconAlertTriangle, IconX }),
        template: `
            <div class="grid max-w-2xl gap-4">
                <Alert :icon="IconInfoCircle" title="Note">Changes can take a minute to appear.</Alert>
                <Alert variant="success" :icon="IconCircleCheck" title="Connected">Your sandbox is ready.</Alert>
                <Alert variant="warning" :icon="IconAlertTriangle">
                    <template #title>Token expires <strong>today</strong></template>
                    Generate a replacement before your next deployment.
                </Alert>
                <Alert variant="danger" :icon="IconX" title="Access denied" role="alert">
                    Check that the token has permission to read orders.
                </Alert>
            </div>
        `,
    }),
};

export const WithoutTitle: Story = {
    render: () => ({
        components: { Alert },
        template: '<Alert variant="secondary">This example uses sample data.</Alert>',
    }),
};
