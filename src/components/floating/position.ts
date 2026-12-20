export type Side = 'top' | 'bottom' | 'left' | 'right';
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
 * @param arrow Optional arrow used to measure the gap.
 * @param offset Explicit distance from the anchor in pixels.
 * @returns Fixed panel coordinates and arrow placement.
 */
export function placePanel(
    target: DOMRect,
    panel: HTMLElement,
    preferred: Side,
    arrow: SVGSVGElement | null,
    offset?: number,
) {
    const padding = 8;
    const halfWidth = (arrow?.clientWidth ?? 0) / 2;
    const halfHeight = (arrow?.clientHeight ?? 0) / 2;
    const gap = offset ?? halfHeight * 2 + 6;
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
    const arrowX = vertical
        ? clamp(x - left, halfWidth, width - halfWidth)
        : side === 'left'
          ? width + halfHeight
          : -halfHeight;
    const arrowY = !vertical
        ? clamp(y - top, halfWidth, height - halfWidth)
        : side === 'top'
          ? height + halfHeight
          : -halfHeight;
    return {
        side,
        position: { left: left + 'px', top: top + 'px' },
        arrowStyle: {
            left: arrowX - halfWidth + 'px',
            top: arrowY - halfHeight + 'px',
            transform: 'rotate(' + rotation[side] + 'deg)',
        },
    };
}
