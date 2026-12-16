<template>
    <section class="mt-8 border border-[var(--border)]">
        <div
            class="flex flex-wrap items-center justify-between gap-4 bg-[var(--surface-muted)] p-5">
            <div>
                <h2 class="text-xl font-bold">Build a variant</h2>
                <p class="text-sm">
                    Edit a swatch, then hover or hold the button to compare states.
                </p>
            </div>
            <Button size="sm" variant="outline" label="Reset" @click="reset" />
        </div>

        <div class="grid gap-6 p-4 sm:p-6 lg:grid-cols-2">
            <div class="min-w-0">
                <div
                    class="grid grid-cols-[auto_repeat(3,minmax(0,1fr))] items-center gap-2 text-xs sm:text-sm">
                    <span></span>
                    <strong v-for="state in states" :key="state" class="text-center">
                        {{ state }}
                    </strong>
                    <template v-for="channel in channels" :key="channel">
                        <span class="capitalize">{{ channel }}</span>
                        <label v-for="state in states" :key="state" class="text-center">
                            <input
                                v-model="values[key(channel, state)]"
                                type="color"
                                class="block h-10 w-full cursor-pointer"
                                :aria-label="channel + ' ' + state" />
                            <code class="text-[10px] sm:text-xs">
                                {{ values[key(channel, state)] }}
                            </code>
                        </label>
                    </template>
                </div>

                <div
                    ref="preview"
                    class="my-5 flex flex-wrap items-center gap-3"
                    :style="variables"></div>
                <p class="text-sm">
                    <code>variant="tertiary"</code>
                    works without a type declaration.
                    {{
                        extend
                            ? 'Primary keeps the site colors.'
                            : 'Only tertiary is registered. Primary falls back to the first color.'
                    }}
                </p>
            </div>

            <div class="min-w-0">
                <div class="mb-3 flex flex-wrap gap-4 text-sm">
                    <label class="flex items-center gap-2">
                        <input v-model="prefix" type="checkbox" />
                        CSS prefix
                    </label>
                    <label class="flex items-center gap-2">
                        <input v-model="extend" type="checkbox" />
                        Extend defaults
                    </label>
                </div>
                <pre
                    class="overflow-auto bg-[var(--surface-muted)] p-4 text-xs leading-5"><code>{{ snippet }}</code></pre>
            </div>
        </div>
        <div class="space-y-2 border-t border-[var(--border)] p-5 text-sm">
            <p>
                <strong>Foreground</strong>
                colors the text and icons.
                <strong>Background</strong>
                fills the component.
                <strong>Border</strong>
                draws its edge. An omitted active state inherits hover, and hover inherits the base
                value.
            </p>
            <p>
                A prefix like
                <code>--accent</code>
                expands to one variable per channel and state. In an object, use literal colors or
                map individual variables with
                <code>background: '--brand'</code>
                for example. Register custom Tailwind utilities separately in
                <code>@theme</code>
                .
            </p>
        </div>
        <div class="grid items-center gap-5 border-t border-[var(--border)] p-5 sm:grid-cols-2">
            <div>
                <h3 class="font-bold">One variant, two themes</h3>
                <p class="mt-1 text-sm">
                    Switch the Storybook theme to see this sample change. With
                    <code>tertiary: '--accent'</code>
                    the same component follows CSS in both themes.
                </p>
                <span
                    class="mt-4 inline-block px-4 py-2 font-bold [--accent-background:#391770] [--accent-foreground:#fff] dark:[--accent-background:#d8c3ff] dark:[--accent-foreground:#21054f] bg-[color:var(--accent-background)] text-[color:var(--accent-foreground)]">
                    <span class="dark:hidden">Light theme</span>
                    <span class="hidden dark:inline">Dark theme</span>
                </span>
            </div>
            <pre class="overflow-auto bg-[var(--surface-muted)] p-4 text-xs leading-5"><code>:root {
  --accent-background: #391770;
  --accent-foreground: #fff;
}
.dark {
  --accent-background: #d8c3ff;
  --accent-foreground: #21054f;
}</code></pre>
        </div>
    </section>
</template>

<script lang="ts" setup>
import type { App } from 'vue';
import { computed, createApp, h, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Badge, Button, createFur, useColor } from '../src';

const states = ['Normal', 'Hover', 'Active'] as const;
const channels = ['foreground', 'background', 'border'] as const;
const initial = {
    foreground: '#ffffff',
    foregroundHover: '#f6f1ff',
    foregroundActive: '#fff3a3',
    background: '#7140cf',
    backgroundHover: '#5624ac',
    backgroundActive: '#391770',
    border: '#53279f',
    borderHover: '#370d7e',
    borderActive: '#21054f',
};

/**
 * Match a channel and state to the corresponding color setting.
 * @param channel
 * @param state
 * @returns The property name used in the example.
 */
function key(channel: (typeof channels)[number], state: (typeof states)[number]) {
    return `${channel}${state === 'Normal' ? '' : state}` as keyof typeof initial;
}

const values = ref({ ...initial });
const prefix = ref(true);
const extend = ref(true);
const preview = ref<HTMLElement>();
const variables = computed(() =>
    Object.fromEntries(
        Object.entries(values.value).map(([field, value]) => [
            '--accent-' + field.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()),
            value,
        ]),
    ),
);

/**
 * Build the Storybook sidebar and toolbar theme.
 * @param dark
 * @returns Storybook manager settings.
 */
const options = computed(() => ({
    extendColors: extend.value,
    colors: { tertiary: prefix.value ? '--accent' : { ...values.value } },
}));

const snippet = computed(() => {
    const config = JSON.stringify(options.value, null, 2).replace(/"(\w+)":/g, '$1:');
    const css = Object.entries(variables.value)
        .map(([name, value]) => '  ' + name + ': ' + value + ';')
        .join('\n');
    return (
        'app.use(createFur(' +
        config +
        '))' +
        (prefix.value ? '\n\n/* app.css */\n:root {\n' + css + '\n}' : '')
    );
});

let app: App | undefined;

/**
 * Mount the example in its own Vue app so it cannot change the Storybook theme.
 */
function mountPreview() {
    if (!preview.value) {
        return;
    }
    app?.unmount();
    app = createApp({
        /**
         * Use the sample palette for Fur components and a plain HTML element.
         * @returns The preview render function.
         */
        setup() {
            const color = useColor();
            return () => [
                h(Button, { variant: 'tertiary', label: 'Try tertiary' }),
                h(Badge, { variant: 'tertiary', counter: 3 }, () => 'New'),
                h(Button, { label: 'Primary', size: 'sm' }),
                h(
                    'span',
                    {
                        style: color('tertiary'),
                        class: 'bg-[color:var(--fur-fill)] text-[color:var(--fur-ink)] px-3 py-1 text-sm',
                    },
                    'Custom tag',
                ),
            ];
        },
    });
    app.use(createFur(options.value));
    app.mount(preview.value);
}

/**
 * Restore the example colors and settings.
 */
function reset() {
    values.value = { ...initial };
    prefix.value = extend.value = true;
}

onMounted(mountPreview);
watch(options, mountPreview);
onBeforeUnmount(() => app?.unmount());
</script>
