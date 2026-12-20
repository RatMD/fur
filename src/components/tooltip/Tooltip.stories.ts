import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, within, waitFor } from 'storybook/test';

import { Button } from '../button';
import {
    Tooltip,
    TooltipProvider,
    TooltipRoot,
    TooltipTrigger,
    TooltipContent,
    TooltipArrow,
    TooltipPortal,
} from './index';

const meta = {
    title: 'Components/Tooltip',
    component: Tooltip,

    parameters: { layout: 'centered' },

    args: { text: 'Copy the installation command', side: 'top', arrow: true, delay: 200 },

    render: (args) => ({
        components: { Tooltip, Button },
        setup: () => ({ args }),
        template: '<div class="p-16"><Tooltip v-bind="args"><Button>Copy</Button></Tooltip></div>',
    }),
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Top: Story = {};

export const Bottom: Story = { args: { side: 'bottom' } };

export const Left: Story = { args: { side: 'left', text: 'Previous' } };

export const Right: Story = { args: { side: 'right', text: 'Next' } };

export const Keyboard: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        const trigger = canvas.getByRole('button');

        trigger.focus();

        // The tooltip is teleported outside the story canvas.
        const body = within(canvasElement.ownerDocument.body);
        await expect(await body.findByRole('tooltip')).toHaveTextContent(
            'Copy the installation command',
        );

        // The arrow should blend into the panel in both themes.
        const tooltip = canvasElement.ownerDocument.querySelector('.rat-tooltip')!;
        const background = getComputedStyle(tooltip).backgroundColor;
        await expect(background).not.toBe('rgba(0, 0, 0, 0)');
        await expect(getComputedStyle(tooltip.querySelector('svg')!).fill).toBe(background);

        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
        trigger.blur();
    },
};

export const Hover: Story = {
    args: { arrow: false, delay: 250 },
    render: (args) => ({
        components: { Tooltip, Button },
        setup: () => ({ args }),
        template: `
            <Tooltip v-bind="args">
                <Button aria-describedby="hint">Copy</Button>
                <template #content>Copy with <kbd>Ctrl+C</kbd></template>
            </Tooltip>
            <span id="hint" hidden>Installation command</span>
        `,
    }),
    play: async ({ canvas, canvasElement, userEvent }) => {
        const trigger = canvas.getByRole('button');
        const body = within(canvasElement.ownerDocument.body);

        await userEvent.hover(trigger);
        await expect(body.queryByRole('tooltip')).toBeNull();
        const tip = await body.findByRole('tooltip');
        await expect(tip).toHaveTextContent('Copy with Ctrl+C');
        await expect(tip.querySelector('svg')).toBeNull();
        await expect(trigger).toHaveAttribute('aria-describedby', 'hint ' + tip.id);

        await userEvent.hover(tip);
        await userEvent.unhover(tip);
        await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
        await expect(trigger).toHaveAttribute('aria-describedby', 'hint');
    },
};

export const Disabled: Story = {
    args: { disabled: true, delay: 0 },
    play: async ({ canvas, canvasElement, userEvent }) => {
        const trigger = canvas.getByRole('button');
        await userEvent.hover(trigger);
        trigger.focus();
        await expect(within(canvasElement.ownerDocument.body).queryByRole('tooltip')).toBeNull();
        trigger.blur();
        await userEvent.unhover(trigger);
    },
};

export const ViewportEdge: Story = {
    render: (args) => ({
        components: { Tooltip, Button },
        setup: () => ({ args }),
        template:
            '<div class="fixed top-1 left-1"><Tooltip v-bind="args"><Button>Copy</Button></Tooltip></div>',
    }),
    play: async ({ canvas, canvasElement }) => {
        const trigger = canvas.getByRole('button');
        trigger.focus();
        const body = within(canvasElement.ownerDocument.body);
        const tip = await body.findByRole('tooltip');

        await waitFor(() => expect(tip).toHaveAttribute('data-side', 'bottom'));
        await expect(tip.getBoundingClientRect().left).toBeGreaterThanOrEqual(8);
        await expect(tip.getBoundingClientRect().top).toBeGreaterThan(
            trigger.getBoundingClientRect().bottom,
        );
        trigger.blur();
        await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
    },
};

export const DarkSurface: Story = {
    args: { light: true },
    render: (args) => ({
        components: { Tooltip, Button },
        setup: () => ({ args }),
        template:
            '<div class="bg-rat-ink p-16"><Tooltip v-bind="args"><Button>Copy</Button></Tooltip></div>',
    }),
};

export const Primitives: StoryObj = {
    render: () => ({
        components: {
            Button,
            TooltipProvider,
            TooltipRoot,
            TooltipTrigger,
            TooltipContent,
            TooltipArrow,
            TooltipPortal,
        },
        template:
            '<TooltipProvider :delay-duration="50"><TooltipRoot><TooltipTrigger as-child><Button>Release status</Button></TooltipTrigger><TooltipPortal><TooltipContent>Preview<TooltipArrow /></TooltipContent></TooltipPortal></TooltipRoot></TooltipProvider>',
    }),
    play: async ({ canvas, canvasElement, userEvent }) => {
        const trigger = canvas.getByRole('button');
        const body = within(canvasElement.ownerDocument.body);
        await userEvent.hover(trigger);
        const tip = await body.findByRole('tooltip');
        await expect(trigger).toHaveAttribute('aria-describedby', tip.id);
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
    },
};
