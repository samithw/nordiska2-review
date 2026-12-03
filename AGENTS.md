# Nordiska Solutions

Work in `nordiska2-review`. Read [docs/design-standards.md](docs/design-standards.md) before changing the UI. Use the [current review preview](https://samithw.github.io/nordiska2-review/preview/) as the visual reference and trace its patterns to the shared components and styles in this checkout.

## For every UI change

1. Inspect the closest existing Nordiska component in the browser and in source before editing. Follow its imports into the shared styles and interaction scripts, including component-specific overrides and responsive rules.
2. Reuse the existing markup patterns, styles, tokens and interactions. Match the surrounding typography, spacing and control states, including keyboard focus and reduced motion where applicable. Ask Samith for approval before introducing a new visual pattern or redesigning an approved section. Flag any disagreement between the preview, checkout and recorded decisions for review.
3. Verify the changed routes in a browser at desktop and mobile widths using the existing server at [http://localhost:4332/](http://localhost:4332/). Open that server first and reuse it. Avoid starting a duplicate or switching ports. If verification is blocked, report the affected route, viewport and state.
4. Exercise the interactions affected by the change. For shared navigation, check current, hover, keyboard focus, open and clicked states for doubled underlines. For enquiry changes, check blue focus and selected values in both the inline form and lightbox. For homepage hero changes, check desktop orbit progression and fullscreen selection, then mobile carousel swipe and controls.
