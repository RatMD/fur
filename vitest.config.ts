import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwind from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    optimizeDeps: {
        include: [
            'storybook/internal/core-events',
            'storybook/theming',
            'shiki/langs/markdown.mjs',
        ],
    },
    plugins: [vue(), tailwind()],
    test: {
        projects: [
            {
                extends: true,
                plugins: [
                    storybookTest({
                        configDir: '.storybook',
                        storybookScript: 'npm run storybook:dev -- --no-open',
                    }),
                ],
                test: {
                    name: 'storybook',
                    fileParallelism: false,
                    testTimeout: 15000,
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright(),
                        instances: [{ browser: 'chromium' }],
                    },
                },
            },
        ],
    },
});
