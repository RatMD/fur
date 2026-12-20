import type { Preview } from '@storybook/vue3-vite';
import type { ComponentProps } from 'react';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { withThemeByClassName } from '@storybook/addon-themes';
import { setup } from '@storybook/vue3';
import { createElement, useSyncExternalStore } from 'react';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { themes } from 'storybook/theming';
import { createFur } from '../src/fur';
import './preview.css';

const channel = addons.getChannel();

/**
 * Apply the selected theme to the preview document.
 * @param theme
 */
function setTheme(theme: string) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.browserScheme = theme;
}

/**
 * Apply the theme selected in Storybook.
 * @param event Storybook globals update.
 */
const sync = ({ globals }: { globals: Record<string, string> }) =>
    setTheme(globals.theme ?? 'light');
channel.on(SET_GLOBALS, sync);
channel.on(GLOBALS_UPDATED, sync);

/**
 * Listen for Storybook theme changes.
 * @param notify
 * @returns A function that removes the listener.
 */
function subscribe(notify: () => void) {
    channel.on(GLOBALS_UPDATED, notify);
    return () => channel.off(GLOBALS_UPDATED, notify);
}

/**
 * Keep the documentation page in sync with the preview theme.
 * @param props
 * @returns The themed documentation container.
 */
function Container(props: ComponentProps<typeof DocsContainer>) {
    const dark = useSyncExternalStore(subscribe, () =>
        document.documentElement.classList.contains('dark'),
    );
    return createElement(DocsContainer, { ...props, theme: dark ? themes.dark : themes.light });
}

let id = 0;
setup((app) => {
    app.use(
        createFur({
            /**
             * Load the shared Fur highlighter on demand.
             * @param source Raw snippet.
             * @param language Syntax identifier.
             * @returns The highlighted HTML.
             */
            async sourceCode(source, language) {
                const { highlightSource } = await import('../src/components/highlighter');
                return highlightSource(source, language);
            },
        }),
    );
    app.config.idPrefix = 'fur-' + ++id;
});

export default {
    tags: ['autodocs'],
    initialGlobals: { theme: 'light' },
    decorators: [
        withThemeByClassName({ themes: { light: 'light', dark: 'dark' }, defaultTheme: 'light' }),
    ],
    parameters: {
        docs: { container: Container },
        backgrounds: { disable: true },
        options: {
            storySort: {
                method: 'alphabetical',
                order: [
                    'Welcome',
                    'Branding',
                    ['Colors', 'Logo', 'LogoLink'],
                    'Components',
                    'Form',
                    'Partials',
                ],
            },
        },
        controls: { expanded: true },
        a11y: { test: 'todo' },
    },
} satisfies Preview;
