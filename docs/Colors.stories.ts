import { variants, brands } from '../src/colors';
import ColorPlayground from './ColorPlayground.vue';

export default { title: 'Branding/Colors', tags: ['!autodocs'] };

export const Palette = {
    render: () => ({
        components: { ColorPlayground },
        setup: () => ({
            example: `<template>
    <span :style="color('tertiary')"
          class="bg-[color:var(--fur-fill)] text-[color:var(--fur-ink)] px-3 py-1 text-sm">
        Custom tag
    </span>
</template>

<script lang="ts" setup>
import { useColor } from '@rat.md/fur';

const color = useColor();
</script>`,
            groups: [
                { title: 'Interface', colors: variants },
                { title: 'Brands', colors: brands },
            ],
        }),

        template: `
            <main class="mx-auto p-5 max-w-5xl">
                <h1 class="text-3xl font-bold">Colors</h1>
                <p class="mt-2">
                    Primary and secondary swap on documentation sites. Default and invert follow the
                    theme.
                </p>
                <ColorPlayground />

                <section class="mt-8 space-y-4">
                    <h2 class="text-xl font-bold">Using colors in your app</h2>
                    <p>
                        Call <code>createFur()</code> once when you set up Vue. A Fur button or badge
                        only needs <code>variant="tertiary"</code> to use the color you added above.
                    </p>
                    <p>
                        For your own elements, call <code>useColor()</code> in Vue setup.
                        It gives you a function that looks up a color by name. The custom tag above
                        uses the same background and text colors as the button.
                    </p>
                    <pre class="overflow-auto bg-[var(--surface-muted)] p-4 text-xs leading-5"><code v-text="example"></code></pre>
                    <p class="text-sm">
                        If a name is missing, Fur uses <code>primary</code> or the first available
                        color. Use <code>useFur()</code> to read the original settings you passed in.
                    </p>
                    <details class="border border-[var(--border)] p-4">
                        <summary class="cursor-pointer font-bold">How Fur prepares a color</summary>
                        <p class="mt-3 text-sm">These helpers run inside Fur. You do not need to import them.</p>
                        <dl class="mt-4 grid gap-2 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-6">
                            <dt><code>createPalette()</code></dt>
                            <dd>Combines the brand colors with your changes and checks each name.</dd>
                            <dt><code>normalizeColor()</code></dt>
                            <dd>Turns a single color or a CSS prefix into individual settings.</dd>
                            <dt><code>resolve()</code></dt>
                            <dd>Reads a CSS variable with a fallback or keeps a literal color as it is.</dd>
                            <dt><code>colorStyle()</code></dt>
                            <dd>Sets up the CSS variables for normal, hover and active states.</dd>
                            <dt><code>toneClasses()</code></dt>
                            <dd>Picks the Tailwind classes for a built-in button color.</dd>
                        </dl>
                    </details>
                </section>
                <section class="mt-8" v-for="group in groups" :key="group.title">
                    <h2 class="text-lg font-bold mb-4">{{ group.title }}</h2>
                    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        <div
                            v-for="name in group.colors"
                            :key="name"
                            class="border border-[var(--border)]"
                        >
                            <div class="flex h-20">
                                <div
                                    v-for="state in name.startsWith('brand')
                                        ? ['', '-hover', '-active', '-disabled']
                                        : ['']"
                                    :key="state"
                                    class="flex-1"
                                    :title="name + state"
                                    :style="{ background: 'var(--color-' + name + state + ')' }"
                                ></div>
                            </div>
                            <div class="p-3">
                                <strong>{{ name }}</strong>
                                <code class="block text-xs">--color-{{ name }}</code>
                                <small v-if="name.startsWith('brand-')" class="mt-2 block text-xs">Base / Hover / Active / Disabled</small>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        `,
    }),
};
