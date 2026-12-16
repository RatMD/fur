import { cva } from 'class-variance-authority';
export const fieldVariants = cva(
    [
        'rat-input box-border block min-h-10 w-full min-w-0 appearance-none rounded-none border border-solid px-3 py-2 font-sans text-sm leading-normal',
        'bg-[color:var(--field-background,var(--surface))] text-[color:var(--field-color,var(--foreground))] shadow-none motion-safe:transition-[border-color,box-shadow]',
        '[--field-line:var(--field-state,var(--field-border,var(--border)))] border-[color:var(--field-line)]',
        'enabled:aria-[invalid=false]:[--field-state:color-mix(in_srgb,var(--color-success),var(--foreground)_15%)] enabled:aria-invalid:[--field-state:color-mix(in_srgb,var(--color-danger),var(--foreground)_15%)]',
        'enabled:hover:not-focus:border-[color-mix(in_srgb,var(--field-line),var(--foreground)_26%)]',
        'enabled:focus:[--focus-line:var(--field-state,var(--field-focus,var(--accent-readable)))] enabled:focus:outline-hidden enabled:focus:border-[color:var(--focus-line)] enabled:focus:shadow-[4px_4px_2px_color-mix(in_srgb,var(--focus-line)_24%,transparent)]',
        'disabled:opacity-55 disabled:cursor-not-allowed disabled:bg-[color:var(--browser-chrome,var(--surface-muted))]',
    ],
    { variants: { kind: { input: '', select: 'peer pr-[42px]', textarea: 'resize-y' } } },
);
export const choiceLabel =
    'rat-choice relative inline-flex items-center gap-2.5 font-sans text-sm font-medium leading-normal text-[color:var(--foreground)] cursor-pointer has-disabled:opacity-50 has-disabled:cursor-not-allowed';
export const choiceInput =
    'peer absolute inset-0 z-1 m-0 block size-full cursor-pointer disabled:cursor-not-allowed appearance-none opacity-0';
export const indicatorVariants = cva(
    [
        'indicator box-border grid size-[19px] shrink-0 place-items-center border border-solid border-[color:var(--foreground-muted)] bg-[color:var(--surface)] text-[color:var(--fur-ink)] motion-safe:transition-[background-color,border-color,box-shadow]',
        'peer-enabled:peer-hover:border-[color:var(--foreground)] peer-enabled:peer-hover:shadow-[2px_2px_var(--border)]',
        'peer-checked:bg-[color:var(--fur-fill)] peer-checked:border-[color:var(--fur-border,color-mix(in_srgb,var(--fur-fill),var(--foreground)_34%))] peer-checked:peer-enabled:peer-hover:bg-[color:var(--fur-hover)] peer-checked:peer-enabled:peer-hover:text-[color:var(--fur-ink-hover)] peer-checked:peer-enabled:peer-hover:border-[color:var(--fur-border-hover,var(--fur-hover))] peer-checked:peer-enabled:peer-active:bg-[color:var(--fur-active)] peer-checked:peer-enabled:peer-active:text-[color:var(--fur-ink-active)] peer-checked:peer-enabled:peer-active:border-[color:var(--fur-border-active,var(--fur-active))] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-[color:var(--accent-readable)] peer-aria-invalid:border-danger',
        'forced-colors:peer-checked:forced-color-adjust-none forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:text-[HighlightText]',
    ],
    {
        variants: {
            kind: {
                checkbox: '[&_svg]:invisible peer-checked:[&_svg]:visible',
                radio: 'rounded-full peer-checked:after:size-[9px] peer-checked:after:rounded-full peer-checked:after:bg-current',
                switch: 'w-9 justify-items-start bg-[color:var(--surface-muted)] p-[3px] text-[color:var(--foreground-muted)] peer-checked:text-[color:var(--fur-ink)] after:size-[11px] after:bg-current motion-safe:after:transition-transform peer-checked:after:translate-x-[17px] rtl:peer-checked:after:-translate-x-[17px]',
            },
        },
    },
);
