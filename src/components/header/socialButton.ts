import type { SocialLink } from './types';
import { h } from 'vue';

/**
 * Map a social link to button attributes, using an image when no icon is supplied.
 * @param link
 * @returns Button props and accessible link attributes.
 */
export function socialButton({ label, href, icon, image, colour }: SocialLink) {
    return {
        href,
        title: label,
        'aria-label': label,
        hoverColor: colour ?? 'var(--header-accent,var(--color-primary))',
        label: !icon && !image ? label : undefined,
        icon:
            icon ??
            (image
                ? () =>
                      h('span', {
                          class: 'image w-5 h-5 bg-current',
                          style: { mask: 'url(' + image + ') center / contain no-repeat' },
                      })
                : undefined),
    };
}
