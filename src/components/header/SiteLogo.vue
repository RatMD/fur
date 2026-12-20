<template>
    <div
        v-if="alignment === 'edge'"
        :class="
            cn(
                'docs-plane [--depth:150px] [--tip:0.75] absolute z-1 top-[3px] left-0',
                'w-[var(--rat-logo-width,360px)] h-[var(--depth)] @container pointer-events-none',
                'before:absolute before:inset-0 before:bg-[color:var(--logo-colour,var(--color-primary))]',
                'before:[clip-path:polygon(0_0,100%_0,calc(100%_*_var(--tip))_100%)]',
                'max-[1151px]:[--depth:130px] max-[768px]:[--depth:104px] max-[768px]:[--tip:0.56]',
                $props.class,
            )
        "
        :style="{ '--logo-colour': colour }">
        <a
            class="docs-brand [--angle:atan2(var(--depth),calc(100cqw_*_var(--tip)))] absolute right-[calc(100%_*_(1_-_var(--tip)))] bottom-0 flex items-end gap-[0.27em] text-[#080b08] font-[750] font-mono text-[length:min(23px,5cqw)] leading-none tracking-[-0.05em] origin-bottom-right [transform:rotate(var(--angle))_translate(-0.75em,-0.85em)] pointer-events-auto [&_span]:text-[0.85em] [&_img]:w-[4.1em] [&_img]:flex-none max-[768px]:text-[min(15px,4cqw)]"
            :href="href"
            :aria-label="label">
            <span v-if="prefix">{{ prefix }}</span>
            <img :src="src" alt="" />
            <span v-if="suffix">{{ suffix }}</span>
        </a>
    </div>
    <div v-else :class="cn('rat-header-logo contents', $props.class)">
        <span
            :style="{ backgroundColor: colour }"
            class="rat-logo-plane absolute z-[4] top-[3px] left-[0] w-[var(--rat-logo-width,360px)] h-[150px] bg-primary pointer-events-none [clip-path:polygon(0_0,100%_0,75%_100%)] max-[1151px]:h-[137px] max-[1051px]:h-[125px] max-[768px]:h-[104px] max-[768px]:[clip-path:polygon(0_0,100%_0,56%_100%)]"
            aria-hidden="true"></span>
        <a
            :href="href"
            :aria-label="label"
            class="rat-brand absolute z-[5] left-[calc(var(--rat-logo-width,360px)_*_0.75)] -translate-x-[86%] top-[clamp(8px,calc(var(--rat-logo-width,360px)_*_0.025),15px)] block @container w-[min(calc(var(--rat-logo-width,360px)_*_0.26),calc(72px_+_var(--rat-logo-width,360px)_*_0.06),108px)] aspect-[108/88] [&_img]:block [&_img]:w-full [&_img]:h-full max-[768px]:top-[9px] max-[768px]:left-[calc(var(--rat-logo-width,360px)_*_0.56)] max-[768px]:w-[min(21%,66px)]">
            <img :src="src" alt="" />
            <span
                class="rat-brand-suffix absolute left-[98%] top-[97%] text-[#080b08] font-[750] text-[length:min(19px,19cqw)] font-mono leading-none tracking-[-0.05em] -translate-y-1/2 -rotate-35 origin-left"
                aria-hidden="true">
                {{ suffix }}
            </span>
        </a>
    </div>
</template>

<script lang="ts">
import type { HTMLAttributes } from 'vue';

export type SiteLogoProps = {
    class?: HTMLAttributes['class'];
    src: string;
    href: string;
    label?: string;
    alignment?: 'edge' | 'standard';
    prefix?: string;
    suffix?: string;
    colour?: string;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';

withDefaults(defineProps<SiteLogoProps>(), { label: 'rat.md home', suffix: '.md' });
</script>
