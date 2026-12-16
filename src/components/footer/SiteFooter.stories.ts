import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconBrandGithubFilled, IconBrandNpm, IconCode } from '@tabler/icons-vue';
import { expect } from 'storybook/test';
import {
    SiteFooter,
    SiteFooterMain,
    SiteFooterBrand,
    SiteFooterNavigation,
    SiteFooterGroup,
    SiteFooterTitle,
    SiteFooterLink,
    SiteFooterRow,
    SiteFooterBottom,
    LogoLink,
    Button,
    ButtonGroup,
} from '../../index';

const meta = {
    title: 'Partials/SiteFooter',
    component: SiteFooter,
    render: (args) => ({
        components: {
            SiteFooter,
            SiteFooterMain,
            SiteFooterBrand,
            SiteFooterNavigation,
            SiteFooterGroup,
            SiteFooterTitle,
            SiteFooterLink,
            SiteFooterRow,
            SiteFooterBottom,
            LogoLink,
            IconCode,
            Button,
            ButtonGroup,
        },
        setup: () => ({ args, IconBrandGithubFilled, IconBrandNpm }),
        template: `
            <SiteFooter v-bind="args">
                <SiteFooterMain layout="row">
                    <LogoLink variant="rat" class="text-white" colour="#f9e520" />
                    <ButtonGroup label="Social links">
                        <Button
                            href="https://github.com/RatMD"
                            variant="ghost"
                            size="sm"
                            icon-only
                            aria-label="GitHub"
                            :icon="IconBrandGithubFilled"
                            hover-color="#0969da" />
                        <Button
                            href="https://www.npmjs.com/org/rat.md"
                            variant="ghost"
                            size="sm"
                            icon-only
                            aria-label="npm"
                            :icon="IconBrandNpm"
                            hover-color="#cb3837" />
                    </ButtonGroup>
                </SiteFooterMain>
                <SiteFooterRow bordered>
                    <p>An open-source component library for Vue 3.</p>
                    <LogoLink class="text-white" variant="pytes-initiative" />
                </SiteFooterRow>
                <SiteFooterBottom>
                    <span>© 2026 rat.md</span>
                    <span class="rat-footer-note">
                        <IconCode :size="16" />
                        Released under the MIT license.
                    </span>
                </SiteFooterBottom>
            </SiteFooter>
        `,
    }),
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Documentation: Story = {};

export const Website: Story = {
    render: () => ({
        components: {
            SiteFooter,
            SiteFooterMain,
            SiteFooterBrand,
            SiteFooterNavigation,
            SiteFooterGroup,
            SiteFooterTitle,
            SiteFooterLink,
            SiteFooterRow,
            SiteFooterBottom,
            LogoLink,
            IconCode,
            Button,
            ButtonGroup,
        },
        setup: () => ({
            IconBrandGithubFilled,
            IconBrandNpm,
            groups: [
                { title: 'Read', items: [{ label: 'Our blog', href: 'https://rat.md/blog' }] },
                {
                    title: 'Explore',
                    items: [{ label: 'Projects', href: 'https://rat.md/projects' }],
                },
                { title: 'Legal', items: [{ label: 'Imprint', href: 'https://rat.md/imprint' }] },
            ],
        }),
        template: `
            <SiteFooter :edge="false">
                <SiteFooterMain layout="grid">
                    <SiteFooterBrand>
                        <LogoLink variant="rat" class="text-white" colour="#f9e520" />
                        <p>Independent code. Free &amp; Open Source.</p>
                        <ButtonGroup label="Social links">
                            <Button
                                href="https://github.com/RatMD"
                                variant="ghost"
                                size="sm"
                                icon-only
                                aria-label="GitHub"
                                :icon="IconBrandGithubFilled"
                                hover-color="#0969da" />
                            <Button
                                href="https://www.npmjs.com/org/rat.md"
                                variant="ghost"
                                size="sm"
                                icon-only
                                aria-label="npm"
                                :icon="IconBrandNpm"
                                hover-color="#cb3837" />
                        </ButtonGroup>
                    </SiteFooterBrand>
                    <SiteFooterNavigation aria-label="Footer">
                        <SiteFooterGroup v-for="group in groups" :key="group.title">
                            <SiteFooterTitle>{{group.title}}</SiteFooterTitle>
                            <SiteFooterLink
                                v-for="item in group.items"
                                :key="item.href"
                                :href="item.href">
                                {{item.label}}
                            </SiteFooterLink>
                        </SiteFooterGroup>
                    </SiteFooterNavigation>
                </SiteFooterMain>
                <SiteFooterRow bordered>
                    <p>An open-source component library for Vue 3.</p>
                    <LogoLink class="text-white" variant="pytes-initiative" />
                </SiteFooterRow>
                <SiteFooterBottom>
                    <span>© 2026 rat.md</span>
                    <span class="rat-footer-note">
                        <IconCode :size="16" />
                        Released under the MIT license.
                    </span>
                </SiteFooterBottom>
            </SiteFooter>
        `,
    }),
};

export const Maintenance: Story = { args: { edge: false } };

export const Centered: Story = {
    render: () => ({
        components: { SiteFooter, SiteFooterMain, LogoLink, SiteFooterNavigation, SiteFooterLink },
        template: `
            <SiteFooter>
                <SiteFooterMain layout="stack" class="items-center text-center">
                    <LogoLink variant="rat" class="text-white" colour="#f9e520" />
                    <SiteFooterNavigation layout="inline">
                        <SiteFooterLink href="#about">About</SiteFooterLink>
                        <SiteFooterLink href="#privacy">Privacy</SiteFooterLink>
                    </SiteFooterNavigation>
                    <small>© 2026 rat.md</small>
                </SiteFooterMain>
            </SiteFooter>
        `,
    }),
};

export const Minimal: Story = {
    render: () => ({
        components: { SiteFooter, SiteFooterBottom },
        template:
            '<SiteFooter :edge="false"><SiteFooterBottom>© 2026 Example Studio</SiteFooterBottom></SiteFooter>',
    }),
};

export const CustomContent: Story = {
    render: () => ({
        components: { SiteFooter },
        template: `
            <SiteFooter>
                <a href="#home">Example Studio</a>
                <nav><a href="#work">Our work</a></nav>
                <a href="#partners">Our partners</a>
                <small>Built by the studio team.</small>
            </SiteFooter>
        `,
    }),

    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'Our work' })).toHaveAttribute(
            'href',
            '#work',
        );
        await expect(canvas.getByText('Built by the studio team.')).toBeVisible();
    },
};
