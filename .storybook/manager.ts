import {
    GLOBALS_UPDATED,
    SET_GLOBALS,
    STORY_CHANGED,
    CURRENT_STORY_WAS_SET,
} from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

/**
 * Build the Storybook sidebar and toolbar theme.
 * @param dark
 * @returns Storybook manager settings.
 */
const options = (dark: boolean) => ({
    theme: create({
        base: dark ? 'dark' : 'light',
        brandTitle: '@rat.md/fur',
        brandUrl: 'https://github.com/RatMD/fur',
        colorPrimary: dark ? '#53d7bd' : '#08775b',
        colorSecondary: dark ? '#53d7bd' : '#08775b',
        appBg: dark ? '#101214' : '#f0f4f0',
        barSelectedColor: dark ? '#53d7bd' : '#08775b',
        fontBase: '"Segoe UI", Arial, sans-serif',
        fontCode: 'Consolas, monospace',
        appBorderRadius: 0,
    }),
});

addons.setConfig(options(false));

/**
 * Keep the selected docs or story route and drop transient controls and theme settings.
 */
function updateCanonical() {
    const path = new URLSearchParams(location.search).get('path');
    const canonical =
        document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
        document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href =
        'https://fur.rat.md/' +
        (path && /^\/(docs|story)\/[\w-]+$/.test(path) ? '?path=' + path : '');
    if (!canonical.isConnected) {
        document.head.append(canonical);
    }
}

addons.register('fur/canonical', (api) => {
    if (document.querySelector('meta[name="robots"][content^="noindex"]')) {
        return;
    }
    updateCanonical();
    /**
     * Wait for Storybook to commit the new URL before reading its path.
     */
    function sync() {
        requestAnimationFrame(updateCanonical);
    }

    api.on(STORY_CHANGED, sync);
    api.on(CURRENT_STORY_WAS_SET, sync);
    window.addEventListener('popstate', sync);
});

addons.register('fur/theme', (api) => {
    /**
     * Apply the current Storybook theme to the manager.
     * @param event Updated Storybook globals.
     */
    const sync = ({ globals }: { globals: Record<string, string> }) =>
        api.setOptions(options(globals.theme === 'dark'));
    api.on(SET_GLOBALS, sync);
    api.on(GLOBALS_UPDATED, sync);
});
