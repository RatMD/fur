import type { TooltipProps } from './Tooltip.vue';

type Side = NonNullable<TooltipProps['side']>;
const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
const rotation = { top: 0, bottom: 180, left: -90, right: 90 };

/**
 * Keep a coordinate within the available space.
 * @param value
 * @param min
 * @param max
 * @returns The bounded coordinate.
 */
function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(value, max));
}

/**
 * Flip to the roomier side when needed and point the arrow back at the trigger.
 * @param target Trigger bounds in viewport coordinates.
 * @param panel
 * @param preferred
 * @param arrow
 * @returns Fixed panel coordinates and arrow placement.
 */
export function placeTooltip(target: DOMRect, panel: HTMLElement, preferred: Side, arrow: boolean) {
    const padding = 8;
    const gap = arrow ? 12 : 6;
    const width = panel.offsetWidth;
    const height = panel.offsetHeight;
    const viewport = document.documentElement;
    const room = {
        top: target.top,
        left: target.left,
        bottom: viewport.clientHeight - target.bottom,
        right: viewport.clientWidth - target.right,
    };
    const vertical = preferred === 'top' || preferred === 'bottom';
    const required = (vertical ? height : width) + gap + padding;
    const fallback = opposite[preferred];
    const side =
        room[preferred] < required && room[fallback] > room[preferred] ? fallback : preferred;
    const x = target.left + target.width / 2;
    const y = target.top + target.height / 2;
    const left = clamp(
        vertical ? x - width / 2 : side === 'left' ? target.left - gap - width : target.right + gap,
        padding,
        viewport.clientWidth - width - padding,
    );
    const top = clamp(
        !vertical
            ? y - height / 2
            : side === 'top'
              ? target.top - gap - height
              : target.bottom + gap,
        padding,
        viewport.clientHeight - height - padding,
    );
    const arrowX = vertical ? clamp(x - left, 6, width - 6) : side === 'left' ? width + 3 : -3;
    const arrowY = !vertical ? clamp(y - top, 6, height - 6) : side === 'top' ? height + 3 : -3;
    return {
        side,
        position: { left: left + 'px', top: top + 'px' },
        arrowStyle: {
            left: arrowX - 6 + 'px',
            top: arrowY - 3 + 'px',
            transform: 'rotate(' + rotation[side] + 'deg)',
        },
    };
}
