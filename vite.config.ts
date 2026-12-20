import { readdirSync } from 'node:fs';
import tailwind from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

const components = readdirSync('src/components', { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map(({ name }) => ['components/' + name, 'src/components/' + name + '/index.ts']);

export default defineConfig({
    plugins: [vue(), tailwind()],
    build: {
        lib: {
            entry: {
                index: 'src/components/index.ts',
                ...Object.fromEntries(components),
            },
            formats: ['es'],
            fileName: (_format, name) => name + '.js',
            cssFileName: 'styles',
        },
        rolldownOptions: {
            external: [
                /^clsx$/,
                /^tailwind-merge$/,
                /^class-variance-authority$/,
                /^vue$/,
                /^shiki\//,
                /^@tabler\/icons-vue$/,
            ],
        },
    },
});
