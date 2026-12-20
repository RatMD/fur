import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { expect, waitFor } from 'storybook/test';
import ScrollArea from './ScrollArea.vue';

const meta = {
    title: 'Components/ScrollArea',
    component: ScrollArea,

    parameters: {
        docs: {
            description: {
                component:
                    'Use a bounded height and provide an accessible region label. Native wheel and keyboard scrolling are preserved.',
            },
        },
    },

    args: { label: 'Release notes', orientation: 'vertical' },

    render: (args) => ({
        components: { ScrollArea },
        setup: () => ({ args }),

        template: `
            <ScrollArea
                v-bind="args"
                :tabindex="0"
                style="height: 180px; border: 1px solid var(--border)"
            >
                <p
                    v-for="n in 25"
                    :key="n"
                    class="px-4 py-3"
                    style="border-bottom: 1px solid var(--border)"
                >
                    Release 1.0.{{ 26 - n }}
                </p>
            </ScrollArea>
        `,
    }),
} satisfies Meta<typeof ScrollArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shadows: Story = {
    args: { shadows: true },
    play: async ({ canvasElement }) => {
        const area = canvasElement.querySelector<HTMLElement>('.rat-scroll-area')!;
        const viewport = area.firstElementChild as HTMLElement;
        await expect(area).toHaveAttribute('data-shadows');
        for (const edge of ['::before', '::after']) {
            const shadow = getComputedStyle(area, edge);
            await expect(shadow.left).toBe('0px');
            await expect(shadow.right).toBe('0px');
        }
        await waitFor(() => expect(area).toHaveAttribute('data-scroll-down'));
        await expect(area).not.toHaveAttribute('data-scroll-up');
        viewport.scrollTop = viewport.scrollHeight;
        await waitFor(() => expect(area).toHaveAttribute('data-scroll-up'));
        await expect(area).not.toHaveAttribute('data-scroll-down');
        viewport.scrollTop = 0;
    },
};
