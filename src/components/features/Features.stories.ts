import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { IconBolt, IconSearch } from '@tabler/icons-vue';
import {
    Features,
    Feature,
    FeatureIcon,
    FeatureTitle,
    FeatureContent,
    FeatureDescription,
} from '../../index';

const example = `<Features v-bind="args">
    <Feature>
        <FeatureIcon />
        <FeatureContent>
            <FeatureTitle>Search</FeatureTitle>
            <FeatureDescription>Filter by technology or package.</FeatureDescription>
        </FeatureContent>
    </Feature>
    <Feature>
        <FeatureIcon><IconBolt :size="24" /></FeatureIcon>
        <FeatureContent>
            <FeatureTitle>Quick setup</FeatureTitle>
            <FeatureDescription>Start with one import.</FeatureDescription>
        </FeatureContent>
    </Feature>
</Features>`;

const meta = {
    title: 'Components/Features',
    component: Features,
    parameters: {
        docs: {
            description: {
                component:
                    'Use one Feature per list item. FeatureIcon includes a green check by default. Insert another icon in its slot or omit it. Set the title level with as. Lists can be vertical, horizontal or a responsive grid.',
            },
            source: {
                code: example.replace(' v-bind="args"', ''),
            },
        },
    },
    args: { layout: 'vertical', columns: 2 },
    render: (args) => ({
        components: {
            Features,
            Feature,
            FeatureIcon,
            FeatureTitle,
            FeatureContent,
            FeatureDescription,
            IconBolt,
            IconSearch,
        },
        setup: () => ({ args }),
        template: example,
    }),
} satisfies Meta<typeof Features>;

export default meta;
type Story = StoryObj<typeof meta>;

export const List: Story = {};

export const Grid: Story = {
    args: { layout: 'grid' },
    parameters: {
        docs: { source: { code: example.replace('v-bind="args"', 'layout="grid" :columns="2"') } },
    },
};
export const Horizontal: Story = {
    args: { layout: 'horizontal' },
    parameters: {
        docs: { source: { code: example.replace('v-bind="args"', 'layout="horizontal"') } },
    },
};
const icons = example.replace('<FeatureIcon />', '<FeatureIcon><IconSearch /></FeatureIcon>');
export const CustomIcons: Story = {
    parameters: { docs: { source: { code: icons.replace(' v-bind="args"', '') } } },
    render: (args) => ({
        components: {
            Features,
            Feature,
            FeatureIcon,
            FeatureTitle,
            FeatureContent,
            FeatureDescription,
            IconBolt,
            IconSearch,
        },
        setup: () => ({ args }),
        template: icons,
    }),
};
