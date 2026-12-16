import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';
import { ColorToggle } from '../../index';

const meta = {
    title: 'Components/ColorToggle',
    component: ColorToggle,
    args: { modelValue: false },
    render: (args) => ({
        components: { ColorToggle },
        setup: () => ({ args, dark: ref(args.modelValue) }),
        template: `<ColorToggle v-model="dark"/>`,
    }),
} satisfies Meta<typeof ColorToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
