@rat.md/fur / Changelog
=======================

## Version 0.2.1 (Beta)
- Add: Set `highlight` on NavigationMenuLink or a dropdown item to tint its background. Customise the tint with `--header-highlight-surface`.
- Fix: Match the dropdown arrow to the first highlighted link, including hover, keyboard focus and current page states.
- Fix: Dim sibling links only while the pointer is over a top-level trigger or link. Moving into a dropdown or mega menu restores full opacity.

## Version 0.2.0 (Beta)
- Add: Provide a native Accordion with optional descriptions and grouped items.
- Add: Compose single or multiple accordions with keyboard navigation and plain or grey panels.
- Add: Animate accordion height and swap icons halfway through a 180° rotation. Respect reduced motion.
- Add: Expose Floating, FloatingArrow and FloatingPortal for custom anchored panels.
- Add: Build tooltips and popovers with shared Floating primitives and optional arrows.
- Add: Dismiss popovers with Escape, an outside click or a close button.
- Add: Offer a light Tooltip for dark surfaces and anchor feedback to external controls.
- Add: Expose scroll directions and optional full-width shadows on ScrollArea.
- Add: Pass source to Preview to enable tabs, copying, a theme dropdown and a colour mode switch.
- Add: Show a copy button on standalone Source blocks and expose its clipboard status.
- Add: Provide an optional Shiki highlighter with Markdown support.
- Add: Demonstrate accordions, light tooltips, popover dismissal and source controls in Storybook.
- Update: Use grey for note alerts by default.
- Update: Give popovers a borderless panel, a softer shadow and a larger arrow.
- Update: Match standalone Source headers and spacing to tabbed examples.
- Update: Apply light and dark syntax colours in Source and Preview.
- Update: Show clipboard and clipboard-check icons with tooltip feedback on copy buttons.
- Update: Place the active tab underline over the bottom divider and use the theme accent colour.
- Update: Fade header colours on hover and focus. Rotate menu chevrons by 180 degrees on toggle over 280 ms.
- Update: Use 14px semibold dropdown links and tint hovered, focused and current items.
- Update: Standardise Vue script blocks and document component helpers.
- Fix: Match ColorToggle to the selected colour scheme and let its rotation finish in Storybook.
- Fix: Keep the active tab underline off the Preview and Source icons.
- Fix: Keep tooltip text readable in dark mode.
- Fix: Scale the logo and keep the .md suffix inside the triangle near its tip.
- Fix: Keep mobile controls below the logo, truncate long project names and prevent dropdown links from overlapping.
- Remove: Drop trailing accordion borders and keep dividers between items only.

## Version 0.1.2 (Alpha)
- Add: New `<Alert />` component & stylings.
- Fix: Storybook favicons.

## Version 0.1.1 (Alpha)
- Info: Test-Release.

## Version 0.1.0 (Alpha)
- Initial Release
