<template>
    <div
        :class="cn('rat-request-endpoint flex min-w-0 items-stretch rounded-none', $props.class)"
        :data-method="method">
        <Badge
            :variant="variant ?? methodColors[method]"
            :class="
                cn(
                    'min-w-20 shrink-0 justify-center rounded-none px-3 py-2 tracking-wide',
                    methodClass,
                )
            ">
            {{ method }}
        </Badge>
        <span
            :class="
                cn(
                    'flex-1 min-w-0 border border-l-0 border-solid border-[color:var(--border)]',
                    'bg-[color:var(--surface-muted)] px-4 py-2 font-mono text-[13px] leading-5 text-[color:var(--foreground)] wrap-anywhere',
                    pathClass,
                )
            ">
            <slot>{{ path }}</slot>
        </span>
    </div>
</template>

<script lang="ts">
import type { Variant } from '../../colors';
import type { HTMLAttributes, Slot } from 'vue';

const methodColors = {
    GET: 'success',
    POST: 'info',
    PUT: 'secondary',
    PATCH: 'warning',
    DELETE: 'danger',
    HEAD: 'invert',
    OPTIONS: 'primary',
} as const satisfies Record<string, Variant>;

export type HttpMethod = keyof typeof methodColors;

export type RequestEndpointProps = {
    method: HttpMethod;
    path?: string;
    variant?: Variant;
    class?: HTMLAttributes['class'];
    methodClass?: HTMLAttributes['class'];
    pathClass?: HTMLAttributes['class'];
};

export type RequestEndpointSlots = {
    default?: Slot;
};
</script>

<script lang="ts" setup>
import { cn } from '../../support/classNames';
import { Badge } from '../badge';

defineProps<RequestEndpointProps>();
defineSlots<RequestEndpointSlots>();
</script>
