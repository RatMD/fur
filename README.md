@rat.md/fur - Vue 3 Component Library
=====================================

We use `@rat.md/fur` on [rat.md](https://rat.md), in our
[VitePress theme](https://github.com/RatMD/vitepress-theme) and across other rat.md projects.
Fur uses rat.md colors by default. You can customize the palette and use the components in your
own projects under the MIT license.

Looking for a more general-purpose Vue 3 component library? Check out [miru](https://miru.at).

[Source](https://github.com/RatMD/fur) · [Storybook](https://fur.rat.md) · [GitHub Pages Mirror](https://ratmd.github.io/fur/) · [MIT](https://github.com/RatMD/fur/blob/HEAD/LICENSE.md)

## Requirements

- Applications need Vue (`^3.5.0`) and `@tabler/icons-vue` (`^3.55.0`).
- Development requires Node.js 24+ and npm.

## Getting Started

Install `@rat.md/fur` and `@tabler/icons-vue` in your Vue 3.5 project.

```sh
npm install @rat.md/fur @tabler/icons-vue@^3.55.0
```

Import the stylesheet once in your application entry point.

```ts
import '@rat.md/fur/styles.css';
```

```vue
<template>
    <Button href="https://docs.rat.md" variant="primary">Browse the docs</Button>
</template>

<script lang="ts" setup>
import { Button } from '@rat.md/fur/button';
</script>
```

## Configure Fur

Components work without a plugin. To customize the palette, install `createFur()` before mounting
your Vue app. Set `brand: 'pytes'` to use the pytesNET primary and secondary colors.

```ts
import { createApp } from 'vue';
import { createFur } from '@rat.md/fur';
import App from './App.vue';
import '@rat.md/fur/styles.css';

const app = createApp(App);
const fur = createFur({
    colors: {
        primary: { background: '#315baf', foreground: '#fff', backgroundHover: '#23478d' },
        secondary: '#69dfd1',
        tertiary: '--color-tertiary',
    },
});

app.use(fur);
app.mount('#app');
```

A single color sets the background. A prefix like `--color-tertiary` reads CSS variables such as
`--color-tertiary-background`, `--color-tertiary-foreground` and `--color-tertiary-border`.
Append `-hover` or `-active` for interactive states. Define these variables in your stylesheet
and override them under `.dark` as needed. To replace the default palette, set
`extendColors: false` and provide at least one color.

### Syntax highlighting

`Source` displays plain text by default. You can place it inside `SourceTabs`, `SourceCard` or
`Preview`. To enable highlighting, pass a `sourceCode(source, language)` callback to `createFur`.
Use your own highlighter or install `shiki@^4.6.0` to use the optional Storybook highlighter.
It supports Vue, TypeScript, JavaScript, HTML, shell scripts and Markdown.

```ts
import { createFur } from '@rat.md/fur'
import { highlightSource } from '@rat.md/fur/highlighter'

app.use(createFur({ sourceCode: highlightSource }))
```

Return trusted HTML with escaped source text, either directly or in a promise. Wrap each line
in a `span.line` for line numbers. If the callback returns `null` or fails, `Source` falls back to
plain text. Set `plain` on an individual `Source` to skip highlighting.

### Styles and routing

The host application supplies its reset and routing. Tailwind CSS 4 projects can use
`@reference '@rat.md/fur/tokens.css';` in their stylesheets.

## Development

```sh
npm ci
npm run dev
```

Open [localhost:6009](http://localhost:6009). Stories import the source directly. Keep component stories
next to their Vue files in `src/components/` and standalone pages in `docs/`.

| Command                                 | Purpose                                                    |
| --------------------------------------- | ---------------------------------------------------------- |
| `npm run build`                         | Check types and build ESM, CSS and declarations in `dist/` |
| `npm run build:watch`                   | Rebuild JavaScript and CSS on change                       |
| `npm run storybook:dev`                 | Start the same local Storybook as `npm run dev`            |
| `npm run storybook:test`                | Run component stories in Chromium                          |
| `npm run storybook:build`               | Generate the static site in `storybook-static/`            |
| `npm run typecheck`                     | Check Vue and TypeScript types without emitting files      |
| `npm run lint` / `npm run lint:fix`     | Check code with ESLint or apply automatic fixes            |
| `npm run format` / `npm run format:fix` | Check formatting with Prettier or apply changes            |
| `npm test`                              | Build Fur, test stories and build Storybook                |

Run `npx playwright install chromium --only-shell` before the first browser test.

## Thanks to

- [Vue](https://vuejs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Tabler Icons](https://tabler.io/icons)
- [Shiki](https://shiki.style)
- [Storybook](https://storybook.js.org)

## Copyright & License

Published under the [MIT License](https://github.com/RatMD/fur/blob/HEAD/LICENSE.md).  \
Copyright © 2026 Sam <sam@rat.md> (https://rat.md)

rat.md is an open-source initiative by pytesNET.
