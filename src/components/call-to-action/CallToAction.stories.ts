import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { IconBrandGithub } from '@tabler/icons-vue';
import {
    CallToAction,
    CallToActionContent,
    CallToActionTitle,
    CallToActionDescription,
    Eyebrow,
    ButtonGroup,
    Section,
    Button,
} from '../../index';

const example = `<CallToAction v-bind="args">
    <CallToActionContent>
        <Eyebrow :mark="false" class="mb-4 text-xs">There’s room for improvements</Eyebrow>
        <CallToActionTitle>You have a curious snout?<br />Then run with the rats.</CallToActionTitle>
        <CallToActionDescription>Try rat.select. Break it. Help make it better.</CallToActionDescription>
    </CallToActionContent>
    <ButtonGroup class="shrink-0">
        <Button href="https://github.com/RatMD/rat.select" variant="dark">
            <IconBrandGithub :size="21"/>Visit rat.select on GitHub
        </Button>
        <Button href="https://rat.md/join-the-rats" variant="light-outline">Join the rats</Button>
    </ButtonGroup>
</CallToAction>`;

const meta = {
    title: 'Partials/CallToAction',
    component: CallToAction,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Group your heading and description in CallToActionContent. Add any actions alongside it. The two columns stack on narrow screens.',
            },
            source: {
                code: example.replace(' v-bind="args"', ' variant="secondary"'),
            },
        },
    },
    args: { variant: 'secondary', edge: true },
    render: (args) => ({
        components: {
            CallToAction,
            CallToActionContent,
            CallToActionTitle,
            CallToActionDescription,
            Eyebrow,
            ButtonGroup,
            Button,
            IconBrandGithub,
            Section,
        },
        setup: () => ({ args }),
        template: `<div class="pt-8">${example}<Section variant="ink" :edge-top="args.edge" :container="false" class="h-12" /></div>`,
    }),
} satisfies Meta<typeof CallToAction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
