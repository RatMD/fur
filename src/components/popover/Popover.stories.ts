import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, waitFor, within } from 'storybook/test';
import { ref } from 'vue';
import { Button } from '../button';
import { Select } from '../select';
import {
    Popover,
    PopoverRoot,
    PopoverTrigger,
    PopoverContent,
    PopoverPortal,
    PopoverArrow,
    PopoverClose,
} from './index';

export default {
    title: 'Components/Popover',
    component: Popover,
    parameters: { layout: 'centered' },
} satisfies Meta<typeof Popover>;

export const Primitives: StoryObj = {
    render: () => ({
        components: {
            Button,
            Select,
            PopoverRoot,
            PopoverTrigger,
            PopoverContent,
            PopoverPortal,
            PopoverArrow,
            PopoverClose,
        },
        setup: () => ({ open: ref(false), channel: ref('Stable') }),
        template: `<PopoverRoot v-model:open="open">
            <PopoverTrigger as-child><Button>Release settings</Button></PopoverTrigger>
            <PopoverPortal>
                <PopoverContent label="Release settings">
                    <div class="grid gap-4">
                        <div>
                            <strong class="block text-lg font-bold">Release settings</strong>
                            <span class="text-[color:var(--foreground-muted)]">Choose which updates to receive.</span>
                        </div>
                        <div class="grid gap-1">
                            <label class="font-semibold" for="release-channel">Update channel</label>
                            <Select id="release-channel" v-model="channel">
                                <option>Stable</option>
                                <option>Preview</option>
                            </Select>
                            <span class="text-xs leading-5 text-[color:var(--foreground-muted)]">{{ channel === 'Stable' ? 'Only tested releases.' : 'Try new features before release.' }}</span>
                        </div>
                        <PopoverClose as-child><Button size="sm" class="w-full">Done</Button></PopoverClose>
                    </div>
                    <PopoverArrow />
                </PopoverContent>
            </PopoverPortal>
        </PopoverRoot>`,
    }),
    play: async ({ canvas, canvasElement, userEvent }) => {
        const trigger = canvas.getByRole('button');
        const body = within(canvasElement.ownerDocument.body);
        await userEvent.click(trigger);
        const dialog = await body.findByRole('dialog', { name: 'Release settings' });
        await expect(trigger).toHaveAttribute('aria-controls', dialog.id);
        const channel = within(dialog).getByRole('combobox', { name: 'Update channel' });
        await expect(channel).toHaveFocus();
        await userEvent.selectOptions(channel, 'Preview');
        await waitFor(() =>
            expect(within(dialog).getByText('Try new features before release.')).toBeVisible(),
        );
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
        await expect(trigger).toHaveFocus();
        await userEvent.click(trigger);
        await userEvent.click(await body.findByText('Done'));
        await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
        await expect(trigger).toHaveFocus();
    },
};
export const Compact: StoryObj = {
    render: () => ({
        components: { Button, Popover },
        template: `<div class="grid justify-items-center gap-3">
            <Popover label="Preview releases" side="top">
                <Button>More</Button>
                <template #content>
                    <strong class="block text-lg">Preview releases</strong>
                    <span class="text-[color:var(--foreground-muted)]">Test upcoming features in a separate project before updating your production site.</span>
                </template>
            </Popover>
            <span class="text-sm text-[color:var(--foreground-muted)]">Click outside the popover or press Escape to close it.</span>
        </div>`,
    }),
    play: async ({ canvas, canvasElement, userEvent }) => {
        const body = within(canvasElement.ownerDocument.body);
        const trigger = canvas.getByRole('button', { name: 'More' });
        await userEvent.click(trigger);
        await waitFor(() =>
            expect(body.getByRole('dialog', { name: 'Preview releases' })).toBeVisible(),
        );
        await userEvent.click(canvasElement);
        await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    },
};
