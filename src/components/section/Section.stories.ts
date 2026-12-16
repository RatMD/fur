import type { Meta, StoryObj } from '@storybook/vue3-vite';

import Section from './Section.vue';

const meta = {
    title: 'Partials/Section',
    component: Section,

    parameters: {
        docs: {
            description: {
                component:
                    'Full-width background with an optional content container. The edge overlaps the neighbouring section.',
            },
        },
    },

    args: { variant: 'secondary', edgeTop: true, container: true },

    render: (args) => ({
        components: { Section },
        setup: () => ({ args }),

        template: `
            <div>
                <Section variant="ink"><div class="pt-8 pb-24">From the nest</div></Section>
                <Section v-bind="args">
                    <div class="py-12 font-bold text-3xl">Independent code. Open source.</div>
                </Section>
            </div>
        `,
    }),
} satisfies Meta<typeof Section>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Angular: Story = {};

export const Plain: Story = { args: { variant: 'muted', edgeTop: false } };
