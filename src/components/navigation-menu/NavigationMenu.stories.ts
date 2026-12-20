import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from 'storybook/test';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuGroup,
    NavigationMenuTitle,
    NavigationMenuLink,
    NavigationMenuFooter,
} from '../../index';

type Args = { layout: 'dropdown' | 'columns' | 'mega' };

const meta: Meta<Args> = {
    title: 'Components/NavigationMenu',
    args: { layout: 'dropdown' },
    render: (args) => ({
        components: {
            NavigationMenu,
            NavigationMenuItem,
            NavigationMenuTrigger,
            NavigationMenuContent,
            NavigationMenuGroup,
            NavigationMenuTitle,
            NavigationMenuLink,
            NavigationMenuFooter,
        },
        setup: () => ({ args }),
        template: `
            <div class="relative min-h-80 p-6">
                <NavigationMenu>
                    <NavigationMenuLink href="#home">Home</NavigationMenuLink>
                    <NavigationMenuItem :layout="args.layout">
                        <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
                        <NavigationMenuContent
                            :class="args.layout==='mega'?'absolute inset-x-0 bg-white text-black shadow-lg':undefined">
                            <div :class="args.layout==='dropdown'?'':'grid grid-cols-2'">
                                <NavigationMenuGroup>
                                    <NavigationMenuTitle>Start</NavigationMenuTitle>
                                    <NavigationMenuLink href="#install">Install</NavigationMenuLink>
                                </NavigationMenuGroup>
                                <NavigationMenuGroup>
                                    <NavigationMenuTitle>Examples</NavigationMenuTitle>
                                    <NavigationMenuLink href="#forms">Forms</NavigationMenuLink>
                                </NavigationMenuGroup>
                            </div>
                            <NavigationMenuFooter>Vue 3</NavigationMenuFooter>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenu>
            </div>
        `,
    }),
};

export default meta;
type Story = StoryObj<Args>;

export const Dropdown: Story = {
    play: async ({ canvas, userEvent }) => {
        const trigger = canvas.getByRole('button', { name: 'Guides' });
        trigger.focus();
        await userEvent.keyboard('{ArrowDown}');
        const link = await canvas.findByText('Install');
        await expect(link).toHaveFocus();
        await expect(link).toHaveStyle({ fontSize: '14px', fontWeight: '600' });
        await userEvent.keyboard('{Escape}');
        await expect(trigger).toHaveFocus();
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    },
};

export const Columns: Story = { args: { layout: 'columns' } };

export const MegaMenu: Story = { args: { layout: 'mega' } };
