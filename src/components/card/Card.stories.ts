import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { IconBrandTypescript, IconBookmark } from '@tabler/icons-vue';
import { expect } from 'storybook/test';
import { ref } from 'vue';

import {
    variants,
    Badge,
    Button,
    Eyebrow,
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardIcon,
    CardTitle,
} from '../../index';

const components = {
    Badge,
    Button,
    Eyebrow,
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardIcon,
    CardTitle,
    IconBrandTypescript,
};

const project = `<Card v-bind="args">
    <CardHeader>
        <Eyebrow :mark="false">TypeScript</Eyebrow>
        <CardTitle>rat.select</CardTitle>
        <CardDescription>Searchable select fields for JavaScript, Vue and Web Components.</CardDescription>
    </CardHeader>
    <CardContent>
        <p>Start with a native select and add search when you need it.</p>
        <Button href="https://docs.rat.md/select/" size="sm" variant="dark">Read docs</Button>
    </CardContent>
</Card>`;

const meta = {
    title: 'Components/Card',
    component: Card,
    parameters: {
        docs: {
            description: {
                component: `Import the parts you need from \`@rat.md/fur/card\`. The frame controls color, padding and shadow. Put any Vue content inside it, in any order. Each part accepts a \`class\` override.

- **CardHeader** groups a heading and a short introduction. Use the regular **Eyebrow** above the title.
- **CardTitle** renders an h2 by default. Set \`as="h3"\` for a nested heading.
- **CardDescription** adds a short paragraph in a quieter color.
- **CardAction** puts a control on the right side of the header.
- **CardContent** holds text, images, forms or buttons.
- **CardFooter** aligns actions at the bottom of cards in the same row.
- **CardIcon** frames a decorative icon. Use \`variant="plain"\` to remove its background.

To migrate a card, move text props into the matching parts and replace action props with a regular Button.`,
            },
        },
    },
    decorators: [() => ({ template: '<div class="mx-auto max-w-md py-3"><story /></div>' })],
    args: { variant: 'surface', shadow: 'hover' },
    argTypes: {
        variant: { control: 'select', options: ['surface', 'muted', 'ink', ...variants, 'custom'] },
        shadow: { control: 'inline-radio', options: ['always', 'hover', 'none'] },
    },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Keep the displayed project snippet in sync with the frame used by each example.
 * @param args Frame settings for this story.
 * @returns The example configuration and its Vue template.
 */
function projectExample(args: NonNullable<Story['args']>): Story {
    const attributes = Object.entries({ shadow: 'hover', ...args })
        .map(([name, value]) => name + '="' + String(value) + '"')
        .join(' ');
    const template =
        args.variant === 'ink' ? project.replace('variant="dark"', 'variant="secondary"') : project;
    return {
        args,
        render: (args) => ({ components, setup: () => ({ args }), template }),
        parameters: { docs: { source: { code: template.replace('v-bind="args"', attributes) } } },
    };
}

export const Project: Story = {
    ...projectExample({}),
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent('rat.select');
        await expect(canvas.getByRole('link')).toHaveAttribute(
            'href',
            'https://docs.rat.md/select/',
        );
        await expect(canvas.getByRole('article').querySelector('footer')).toBeNull();
    },
};

const withFooter = `<Card shadow="hover">
    <CardHeader>
        <Eyebrow>Reading list</Eyebrow>
        <CardTitle as="h3">Getting started</CardTitle>
        <CardDescription>Save a guide for your next project.</CardDescription>
        <CardAction>
            <Button
                variant="ghost"
                size="sm"
                icon-only
                :icon="IconBookmark"
                aria-label="Save guide"
                :aria-pressed="saved"
                @click="saved = !saved"
            />
        </CardAction>
    </CardHeader>
    <CardContent>
        <Badge variant="success" soft>{{ saved ? 'Saved' : 'Available' }}</Badge>
    </CardContent>
    <CardFooter class="justify-between border-t border-current/15 pt-4">
        <span class="text-sm">5 min read</span>
        <Button href="https://docs.rat.md/select/guide/installation" size="sm">Open guide</Button>
    </CardFooter>
</Card>`;

export const WithFooter: Story = {
    parameters: {
        docs: {
            source: {
                code: `<template>
    ${withFooter.replaceAll('\n', '\n    ')}
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { IconBookmark } from '@tabler/icons-vue';
import { Badge, Button, Eyebrow, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@rat.md/fur';

const saved = ref(false);
</script>`,
            },
            description: {
                story: 'Use the bookmark to try a header action. The link stays in the footer.',
            },
        },
    },
    render: (args) => ({
        components,
        setup: () => ({ args, IconBookmark, saved: ref(false) }),
        template: withFooter.replace('<Card shadow="hover">', '<Card v-bind="args">'),
    }),
    play: async ({ canvas, userEvent }) => {
        const save = canvas.getByRole('button', { name: 'Save guide' });
        await expect(canvas.getByRole('heading', { level: 3 })).toBeVisible();
        await userEvent.click(save);
        await expect(canvas.getByText('Saved')).toBeVisible();
        await expect(canvas.getByRole('link').closest('footer')).not.toBeNull();
        await userEvent.click(save);
    },
};

const minimal = `<Card shadow="hover">
    <CardContent>
        <p>Everything is up to date.</p>
    </CardContent>
</Card>`;

export const ContentOnly: Story = {
    parameters: { docs: { source: { code: minimal } } },
    render: (args) => ({
        components,
        setup: () => ({ args }),
        template: minimal.replace('<Card shadow="hover">', '<Card v-bind="args">'),
    }),
    play: async ({ canvas }) => {
        const card = canvas.getByRole('article');
        await expect(card.children).toHaveLength(1);
        await expect(card.firstElementChild).toHaveAttribute('data-slot', 'card-content');
    },
};

const icon = `<Card colour="#3178c6" shadow="hover">
    <CardIcon><IconBrandTypescript :size="32" /></CardIcon>
    <CardHeader>
        <CardTitle>TypeScript</CardTitle>
        <CardDescription>Get type hints as you write.</CardDescription>
    </CardHeader>
</Card>`;

export const WithIcon: Story = {
    args: { colour: '#3178c6' },
    parameters: { docs: { source: { code: icon } } },
    render: (args) => ({
        components,
        setup: () => ({ args }),
        template: icon.replace('<Card colour="#3178c6" shadow="hover">', '<Card v-bind="args">'),
    }),
};

export const Highlight: Story = projectExample({ variant: 'secondary', shadow: 'always' });
export const Ink: Story = projectExample({ variant: 'ink' });
export const PermanentShadow: Story = projectExample({
    shadow: 'always',
    colour: 'var(--color-success)',
});
export const OnHover: Story = projectExample({ shadow: 'hover', colour: 'var(--color-info)' });
export const Danger: Story = projectExample({ variant: 'danger', shadow: 'always' });

export const TailwindOverrides: Story = {
    ...projectExample({
        class: 'p-8 bg-light border-info rounded-xl shadow-none hover:shadow-none',
        shadow: 'always',
    }),

    play: async ({ canvas }) => {
        const el = canvas.getByRole('article');

        await expect(el).toHaveClass(
            'p-8',
            'bg-light',
            'border-info',
            'shadow-none',
            'hover:shadow-none',
        );
        await expect(el).not.toHaveClass('p-[var(--card-padding,26px)]');
        await expect(el).not.toHaveClass('bg-[color:var(--card-background)]');
        await expect(el).not.toHaveClass(
            'shadow-[6px_6px_var(--card-shadow-blur)_var(--card-shadow)]',
        );
    },
};
