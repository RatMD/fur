import type { HttpMethod } from './index';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import { variants } from '../../colors';
import { RequestEndpoint } from './index';

const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'] satisfies HttpMethod[];

const meta = {
    title: 'Components/RequestEndpoint',
    component: RequestEndpoint,
    args: { method: 'POST', path: '/buy/browse/v1/item/{itemId}/check_compatibility' },
    argTypes: {
        method: { control: 'select', options: methods },
        variant: { control: 'select', options: variants },
    },
    render: (args) => ({
        components: { RequestEndpoint },
        setup: () => ({ args }),
        template: '<RequestEndpoint v-bind="args" />',
    }),
} satisfies Meta<typeof RequestEndpoint>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvas, args }) => {
        await expect(canvas.getByText(args.method)).toBeVisible();
        await expect(canvas.getByText(args.path!)).toBeVisible();
    },
};

export const Methods: Story = {
    render: () => ({
        components: { RequestEndpoint },
        setup: () => ({ methods }),
        template: `
            <div class="grid gap-3">
                <RequestEndpoint v-for="method in methods" :key="method" :method="method">
                    /api/projects/{projectId}
                </RequestEndpoint>
            </div>
        `,
    }),
};

export const CustomVariant: Story = {
    args: { method: 'GET', variant: 'primary', path: '/projects/docs' },
};

export const NarrowContainer: Story = {
    render: (args) => ({
        components: { RequestEndpoint },
        setup: () => ({ args }),
        template: `
            <div class="w-72 max-w-full">
                <RequestEndpoint :method="args.method">{{ args.path }}</RequestEndpoint>
            </div>
        `,
    }),
    play: async ({ canvas, args }) => {
        const path = canvas.getByText(args.path!);
        await expect(path.scrollWidth).toBeLessThanOrEqual(path.clientWidth);
    },
};
