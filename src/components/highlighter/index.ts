import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

const highlighter = createHighlighterCore({
    themes: [import('shiki/themes/github-light.mjs'), import('shiki/themes/github-dark.mjs')],
    langs: [
        import('shiki/langs/typescript.mjs'),
        import('shiki/langs/javascript.mjs'),
        import('shiki/langs/shellscript.mjs'),
        import('shiki/langs/vue.mjs'),
        import('shiki/langs/html.mjs'),
        import('shiki/langs/markdown.mjs'),
    ],
    engine: createJavaScriptRegexEngine(),
});

/**
 * Highlight a source sample for both themes.
 * @param source
 * @param language
 * @returns A promise containing the highlighted HTML.
 * @throws Error If Shiki cannot load or highlight the requested language.
 */
export async function highlightSource(
    source: string,
    language: string = 'typescript',
): Promise<string> {
    return (await highlighter).codeToHtml(source, {
        lang: language,
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false,
        // Lines are block elements so line numbers and empty lines stay aligned.
        transformers: [
            {
                postprocess: (html) =>
                    html.replaceAll('</span>\n<span class="line', '</span><span class="line'),
            },
        ],
    });
}
