import type { HeaderItem, HeaderSelector } from './types';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, waitFor } from 'storybook/test';
import { ref } from 'vue';
import {
    SiteHeader,
    SiteHeaderBar,
    SiteHeaderActions,
    SiteHeaderSelector,
    SiteHeaderToggle,
    SiteHeaderMobile,
    SiteHeaderNavigation,
    NavigationMenu,
    SiteLogo,
    Button,
    Divider,
    ColorToggle,
} from '../../index';

type Args = { items: HeaderItem[]; selector?: HeaderSelector; docs?: boolean; mobile?: boolean };

const meta: Meta<Args> = {
    title: 'Partials/SiteHeader',
    parameters: { layout: 'fullscreen' },
    args: {
        items: [
            {
                id: 'docs',
                label: 'Guides',
                items: [
                    { label: 'rat.select', href: 'https://docs.rat.md/select/', highlight: true },
                ],
            },
            {
                id: 'packages',
                label: 'Projects',
                kind: 'hero',
                projects: [
                    {
                        id: 'select',
                        label: 'rat.select',
                        href: 'https://docs.rat.md/select/',
                        description: 'Custom select fields',
                    },
                ],
            },
            {
                id: 'community',
                label: 'Community',
                kind: 'columns',
                columns: [
                    [{ label: 'GitHub', href: 'https://github.com/RatMD' }],
                    [{ label: 'npm', href: 'https://www.npmjs.com/org/rat.md' }],
                ],
            },
            { id: 'site', label: 'Website', href: 'https://rat.md' },
        ],
    },
    render: (args) => ({
        components: {
            SiteHeader,
            SiteHeaderBar,
            SiteHeaderActions,
            SiteHeaderSelector,
            SiteHeaderToggle,
            SiteHeaderMobile,
            SiteHeaderNavigation,
            NavigationMenu,
            SiteLogo,
            Button,
            Divider,
            ColorToggle,
        },
        setup: () => ({ args, dark: ref(false) }),
        template: `
            <div class="min-h-[480px]">
                <SiteHeader>
                    <SiteHeaderBar>
                        <SiteLogo src="./rat.svg" href="https://rat.md" />
                        <SiteHeaderSelector v-if="args.selector" v-bind="args.selector" />
                        <SiteHeaderNavigation>
                            <NavigationMenu :items="args.items" />
                        </SiteHeaderNavigation>
                        <SiteHeaderActions>
                            <Divider orientation="vertical" />
                            <ColorToggle v-if="args.docs" v-model="dark" />
                            <Button
                                v-else
                                size="sm"
                                variant="secondary"
                                href="https://rat.md/join-the-rats">
                                Join the Rats
                            </Button>
                            <SiteHeaderToggle />
                        </SiteHeaderActions>
                    </SiteHeaderBar>
                    <SiteHeaderMobile>
                        <NavigationMenu :items="args.items" label="Mobile navigation" />
                    </SiteHeaderMobile>
                </SiteHeader>
            </div>
        `,
    }),
};

export default meta;
type Story = StoryObj<Args>;

export const Website: Story = {
    play: async ({ canvas, userEvent }) => {
        const trigger = canvas.getByRole('button', { name: 'Projects' });
        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await waitFor(() => expect(canvas.getByText('Custom select fields')).toBeVisible());
        await userEvent.keyboard('{Escape}');
        await expect(trigger).toHaveFocus();
        await userEvent.click(canvas.getByRole('button', { name: 'Guides' }));
        const link = await canvas.findByRole('link', { name: 'rat.select' });
        const panel = link.closest('.rat-header-dropdown')!;
        await expect(link).toHaveAttribute('data-highlight');
        await waitFor(() => {
            expect(getComputedStyle(link).backgroundColor).toBe('rgb(233, 238, 235)');
            expect(getComputedStyle(panel, '::before').backgroundColor).toBe(
                getComputedStyle(link).backgroundColor,
            );
        });
        await userEvent.keyboard('{Escape}');
    },
};

export const ProjectPicker: Story = {
    args: {
        selector: {
            label: 'select',
            mark: '/',
            items: [
                {
                    id: 'select',
                    label: 'rat.select',
                    href: 'https://docs.rat.md/select/',
                    description: 'Custom select fields',
                },
                {
                    id: 'miru',
                    label: 'miru.',
                    href: 'https://miru.at',
                    description: 'Vue components',
                },
            ],
        },
    },

    play: async ({ canvas, userEvent }) => {
        const trigger = canvas.getByRole('button', { name: /select/i });

        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');

        await userEvent.keyboard('{Escape}');
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    },
};

export const Documentation: Story = { args: { ...ProjectPicker.args, docs: true } };

export const Minimal: Story = {
    render: () => ({
        components: { SiteHeader, SiteHeaderBar, SiteLogo, Button },
        template:
            '<SiteHeader><SiteHeaderBar><SiteLogo src="./rat.svg" href="/"/><Button class="ml-auto" href="https://rat.md">Website</Button></SiteHeaderBar></SiteHeader>',
    }),
};

export const Mobile: Story = {
    globals: { viewport: { value: 'mobile1' } },
    parameters: { viewport: { defaultViewport: 'mobile1' } },
};

export const CustomMenu: Story = {
    args: {
        items: [{ id: 'help', label: 'Help', items: [{ label: 'Questions', href: '#questions' }] }],
    },
};
