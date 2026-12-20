export { default as Popover } from './Popover.vue';

export type { PopoverProps, PopoverSlots, PopoverEmits } from './Popover.vue';
export { default as PopoverRoot } from './PopoverRoot.vue';

export type { PopoverRootProps, PopoverRootSlots, PopoverRootEmits } from './PopoverRoot.vue';
export { default as PopoverTrigger } from './PopoverTrigger.vue';

export type { PopoverTriggerProps, PopoverTriggerSlots } from './PopoverTrigger.vue';
export { default as PopoverContent } from './PopoverContent.vue';

export type { PopoverContentProps, PopoverContentSlots } from './PopoverContent.vue';
export { default as PopoverClose } from './PopoverClose.vue';

export type { PopoverCloseProps, PopoverCloseSlots } from './PopoverClose.vue';
export { FloatingPortal as PopoverPortal, FloatingArrow as PopoverArrow } from '../floating';

export type {
    FloatingArrowProps as PopoverArrowProps,
    FloatingPortalProps as PopoverPortalProps,
    FloatingPortalSlots as PopoverPortalSlots,
} from '../floating';
