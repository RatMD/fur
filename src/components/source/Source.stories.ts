import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { expect, waitFor } from 'storybook/test';
import Source from './Source.vue';

const meta = {
    title: 'Components/Source',
    component: Source,

    parameters: {
        docs: {
            description: {
                component:
                    'Shiki highlights the source on demand. A plain code block is available while it loads.',
            },
        },
    },

    args: { source: "import { Button } from '@rat.md/fur';", language: 'typescript' },
} satisfies Meta<typeof Source>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Compact: Story = {
    play: async ({ canvasElement }) => {
        await waitFor(() => expect(canvasElement.querySelector('pre.shiki')).toBeInTheDocument(), {
            timeout: 5000,
        });
    },
};

export const Plain: Story = {
    args: { plain: true, source: '<Button>Read docs</Button>' },

    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('pre code')).toHaveTextContent(
            '<Button>Read docs</Button>',
        );
        await expect(canvasElement.querySelector('pre button')).toBeNull();
    },
};

export const Container: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('button', { name: 'Copy code' })).toBeVisible();
    },
    args: {
        variant: 'container',
        source: "import { Button } from '@rat.md/fur';\nimport '@rat.md/fur/styles.css';",
    },
};

export const WithoutNumbers: Story = { args: { variant: 'container', lineNumbers: false } };
