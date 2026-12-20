import type { StorybookConfig } from '@storybook/vue3-vite';

export default {
    stories: ['../docs/**/*.mdx', '../docs/**/*.stories.ts', '../src/components/**/*.stories.ts'],
    staticDirs: ['./public'],
    addons: [
        '@storybook/addon-docs',
        '@storybook/addon-a11y',
        '@storybook/addon-themes',
        '@storybook/addon-vitest',
    ],
    framework: {
        name: '@storybook/vue3-vite',
        options: { docgen: process.env.VITEST === 'true' ? false : 'vue-component-meta' },
    },
    core: { disableTelemetry: true },
    /**
     * Keep the GitHub Pages mirror and development server out of search results.
     * @param head Existing manager markup.
     * @param context Storybook build settings.
     * @returns The head with the deployment's indexing policy.
     */
    managerHead(head, { configType }) {
        const mirror = process.env.GITHUB_ACTIONS === 'true';
        const policy = mirror || configType !== 'PRODUCTION' ? 'noindex' : 'index';
        return `${head ?? ''}<meta name="robots" content="${policy}, follow" />`;
    },
    /**
     * Disable library output for the Storybook application.
     * @param config Vite configuration supplied by Storybook.
     * @returns The application build configuration.
     */
    async viteFinal(config) {
        config.build = { ...config.build, lib: undefined, rolldownOptions: {} };
        return config;
    },
} satisfies StorybookConfig;
