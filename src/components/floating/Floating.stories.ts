import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, waitFor, within } from 'storybook/test';
import { ref, useTemplateRef } from 'vue';
import { Floating, FloatingArrow, FloatingPortal } from './index';

export default {
    title: 'Components/Floating',
    component: Floating,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Position a panel next to a DOM element. Floating handles placement while your component controls visibility, focus and keyboard interaction.',
            },
        },
    },
    args: { side: 'bottom', sideOffset: 14 },
    argTypes: { side: { control: 'select', options: ['top', 'right', 'bottom', 'left'] } },
} satisfies Meta<typeof Floating>;

export const Anchored: StoryObj<typeof Floating> = {
    render: (args) => ({
        components: { Floating, FloatingArrow, FloatingPortal },
        setup: () => ({ args, open: ref(false), anchor: useTemplateRef('anchor') }),
        template: `<button ref="anchor" type="button" class="bg-primary px-4 py-2 font-bold text-on-primary" :aria-expanded="open" @click="open = !open" @keydown.esc="open = false">Toggle panel</button>
            <FloatingPortal>
                <Floating v-bind="args" :anchor="anchor" :open="open" class="bg-[var(--surface)] px-4 py-3 text-[color:var(--foreground)] shadow-lg" v-slot="{ side }">
                    <FloatingArrow />
                    Placed on the {{ side }}
                </Floating>
            </FloatingPortal>`,
    }),
    play: async ({ canvas, canvasElement, userEvent }) => {
        const trigger = canvas.getByRole('button');
        const body = within(canvasElement.ownerDocument.body);
        await userEvent.click(trigger);
        const panel = await body.findByText(/Placed on the/);
        await waitFor(() => expect(panel).toBeVisible());
        await expect(panel).toHaveTextContent('Placed on the ' + panel.dataset.side);
        await expect(panel.querySelector('svg')).toBeInTheDocument();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(panel).not.toBeInTheDocument());
    },
};
