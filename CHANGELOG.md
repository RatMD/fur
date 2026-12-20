@rat.md/fur / Changelog
=======================

## Version 0.2.0 (Beta)
- Add: Expose Floating, FloatingArrow and FloatingPortal for custom anchored panels.
- Add: Enable vertical scroll shadows with the ScrollArea shadows prop.
- Add: Provide an optional Shiki highlighter with Markdown support.
- Add: Give note alerts a grey default colour.
- Add: Pass source to Preview for built-in tabs, copying, a palette picker and a colour mode switch.
- Add: Provide popover and tooltip primitives with shared positioning and optional arrows.
- Add: Dismiss popovers with Escape, an outside click or a close button.
- Add: Compose accordions from root, item, header, trigger and content primitives.
- Add: Support single and multiple selection, keyboard navigation and a grey panel variant.
- Add: A native Accordion with plus and minus icons, descriptions and optional grouping.
- Add: A light Tooltip option for dark surfaces.
- Add: Show a copy button on standalone Source containers and report clipboard results in a tooltip.
- Add: Anchor tooltip feedback to external controls and expose the copy button status.
- Add: Expose vertical scroll directions on ScrollArea.
- Add: Cover grouped accordions, light tooltips and standalone source controls in Storybook.
- Update: Share Floating between Tooltip and Popover.
- Update: Standardise Vue script blocks and document component helpers.
- Update: Apply light and dark syntax colours within Source and Preview.
- Update: Share the preview toolbar and its arrow dropdown across Storybook and documentation.
- Update: Use 14px semibold dropdown links and a light brand tint for hover, keyboard focus and the current page.
- Update: Give popovers a borderless panel, a softer shadow and a larger arrow.
- Update: Animate accordion height on open and close and respect reduced motion.
- Update: Rotate only the accordion icon and switch between plus and minus halfway through the turn.
- Update: Fade header colours on hover and focus. Rotate chevrons by 180 degrees when menus open or close (280 ms).
- Update: Show clipboard and clipboard-check icons with a tooltip on copy buttons.
- Update: Mark the active tab with a green underline.
- Update: Align standalone source headers and spacing with tabbed examples.
- Fix: Let the colour toggle finish rotating before Storybook switches themes.
- Fix: Extend scroll shadows across the full width of the scroll area.
- Fix: Replace the inactive Outside button with dismissal instructions in the compact popover story.
- Fix: Align the active tab indicator with the bottom divider.
- Fix: Match the standalone ColorToggle to the selected scheme and sync its Storybook preview.
- Fix: Keep the active underline off the Preview and Source icons.
- Fix: Keep tooltip text readable when dark mode is active.
- Fix: Scale the logo with the triangle width and keep the .md suffix inside near the tip.
- Fix: Keep mobile dropdown links clear of adjacent navigation items.
- Fix: Keep mobile header controls below the logo and truncate long project names.
- Remove: Trailing borders from accordion groups and standalone items.
- Remove: Excess vertical padding from standalone code blocks.

## Version 0.1.2 (Alpha)
- Add: New `<Alert />` component & stylings.
- Fix: Storybook favicons.

## Version 0.1.1 (Alpha)
- Info: Test-Release.

## Version 0.1.0 (Alpha)
- Initial Release
