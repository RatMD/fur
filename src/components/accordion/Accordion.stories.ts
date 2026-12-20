import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, waitFor } from 'storybook/test';
import {
    Accordion,
    AccordionRoot,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionContent,
} from './index';

export default { title: 'Components/Accordion', component: Accordion } satisfies Meta<
    typeof Accordion
>;

export const Group: StoryObj<typeof Accordion> = {
    render: () => ({
        components: { Accordion },
        template:
            '<div><Accordion title="Installation" description="Package manager" name="guide">Run npm install @rat.md/fur.</Accordion><Accordion title="Styling" name="guide">Import the stylesheet once.</Accordion></div>',
    }),
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByText('Installation'));
        await expect(canvas.getByText('Run npm install @rat.md/fur.')).toBeVisible();
        await userEvent.click(canvas.getByText('Styling'));
        await expect(canvas.getByText('Import the stylesheet once.')).toBeVisible();
        await waitFor(() =>
            expect(canvas.getByText('Run npm install @rat.md/fur.')).not.toBeVisible(),
        );
    },
};

const primitives = {
    AccordionRoot,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionContent,
};

export const Plain: StoryObj = {
    render: () => ({
        components: primitives,
        template:
            '<AccordionRoot variant="plain" default-value="Installation"><AccordionItem v-for="name in [\'Installation\', \'Configuration\']" :key="name" :value="name"><AccordionHeader><AccordionTrigger>{{ name }}</AccordionTrigger></AccordionHeader><AccordionContent>{{ name }} instructions</AccordionContent></AccordionItem></AccordionRoot>',
    }),
    play: async ({ canvas, userEvent }) => {
        const first = canvas.getByRole('button', { name: 'Installation' });
        const last = canvas.getByRole('button', { name: 'Configuration' });
        await expect(first).toHaveAttribute('aria-expanded', 'true');
        first.focus();
        await userEvent.keyboard('{ArrowDown}');
        await expect(last).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await expect(first).toHaveAttribute('aria-expanded', 'false');
        await waitFor(() => expect(canvas.getByText('Configuration instructions')).toBeVisible());
        await userEvent.click(last);
        await expect(last).toHaveAttribute('aria-expanded', 'false');
    },
};
export const Panel: StoryObj = {
    render: () => ({
        components: primitives,
        template:
            '<AccordionRoot type="multiple" variant="panel"><AccordionItem v-for="n in 3" :key="n" :value="String(n)" :disabled="n === 2"><AccordionHeader><AccordionTrigger>Step {{ n }}</AccordionTrigger></AccordionHeader><AccordionContent>Instructions for step {{ n }}</AccordionContent></AccordionItem></AccordionRoot>',
    }),
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Step 1' }));
        await userEvent.keyboard('{ArrowDown}');
        await expect(canvas.getByRole('button', { name: 'Step 3' })).toHaveFocus();
        await userEvent.keyboard(' ');
        await waitFor(() => expect(canvas.getByText('Instructions for step 1')).toBeVisible());
        await waitFor(() => expect(canvas.getByText('Instructions for step 3')).toBeVisible());
    },
};
