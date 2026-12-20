import type { Side } from './position';
import type { Ref } from 'vue';
import { provide, ref, watchPostEffect } from 'vue';
import { arrowKey } from './context';
import { placePanel } from './position';

/**
 * Keep the panel and arrow aligned during scrolling and resizing.
 * @param anchor Element the panel points to.
 * @param panel Rendered floating element.
 * @param open Whether to observe layout changes.
 * @param options Preferred side and spacing.
 * @param close Called when the anchor leaves the document or has no layout box.
 * @returns The resolved side and fixed position styles.
 */
export function usePosition(
    anchor: Readonly<Ref<HTMLElement | undefined>>,
    panel: Readonly<Ref<HTMLElement | null>>,
    open: Readonly<Ref<boolean>>,
    options: { side: Side; sideOffset?: number },
    close: () => void,
) {
    const placement = ref(options.side);
    const position = ref({});
    const arrowStyle = ref<Record<string, string>>({});
    provide(arrowKey, arrowStyle);

    watchPostEffect((cleanup) => {
        const target = anchor.value;
        const element = panel.value;
        if (!open.value || !target || !element) {
            return;
        }
        const side = options.side;
        const gap = options.sideOffset;
        const arrow = element.querySelector<SVGSVGElement>('.tip-arrow');

        /**
         * Measure the anchor and panel and apply their current placement.
         */
        function update() {
            if (!target?.isConnected || !target.getClientRects().length || !element) {
                return close();
            }
            const result = placePanel(target.getBoundingClientRect(), element, side, arrow, gap);
            placement.value = result.side;
            position.value = result.position;
            arrowStyle.value = result.arrowStyle;
        }
        update();
        const observer = new ResizeObserver(update);
        observer.observe(target);
        observer.observe(element);
        if (arrow) {
            observer.observe(arrow);
        }
        window.addEventListener('resize', update);
        window.addEventListener('scroll', update, true);
        cleanup(() => {
            observer.disconnect();
            window.removeEventListener('resize', update);
            window.removeEventListener('scroll', update, true);
        });
    });
    return { placement, position };
}
