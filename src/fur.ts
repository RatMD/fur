import type { ColorOptions } from './colors';
import type { InjectionKey, Plugin } from 'vue';
import { inject } from 'vue';
import { createPalette, paletteKey } from './colors';

/**
 * Highlight source text with the app's preferred highlighter.
 * @param source Raw text to escape before adding markup.
 * @param language Language of the snippet.
 * @returns Trusted HTML or null for plain text, immediately or in a promise.
 */
export type SourceHighlighter = (
    source: string,
    language: string,
) => string | null | Promise<string | null>;

export interface FurOptions extends ColorOptions {
    sourceCode?: SourceHighlighter;
}

const furKey: InjectionKey<FurOptions> = Symbol.for('@rat.md/fur/options');

/**
 * Read the current Vue app’s Fur settings during setup.
 * @returns The configured options or an empty object when Fur is not installed.
 */
export function useFur(): FurOptions {
    return inject(furKey, {});
}

/**
 * Create a Vue plugin with a palette and an optional source highlighter.
 * @param options Settings shared by the app’s components.
 * @returns The plugin to pass to app.use().
 * @throws Error If the palette is empty or a variant name is invalid.
 */
export function createFur(options: FurOptions = {}): Plugin {
    const palette = createPalette(options);
    return {
        /**
         * Share the settings and palette with this Vue app.
         * @param app
         */
        install(app) {
            app.provide(furKey, options);
            app.provide(paletteKey, palette);
        },
    };
}
