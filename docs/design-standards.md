# Nordiska Solutions design standards

Use the [published review preview](https://samithw.github.io/nordiska2-review/preview/) as the visual reference and this checkout to find the implementing component, styles and interactions. The desktop homepage and menu, mobile carousel and inline Contact focus were inspected in the published preview. The local homepage was also checked in desktop and mobile layouts on `http://localhost:4332/`.

The figures below describe existing components. Start from the closest live example and follow the stylesheet cascade. `approved.css` contains earlier declarations that are overridden later in the file or by page and component styles. The local `/design-preview/` pages show alternate designs side by side. For routine changes to navigation or Locations, use the version shown in the published review preview.

## Page designs and shared components

The current site carries forward Cleantech Growth, Services Journey, Industries Explorer and Locations Network. Use the following page patterns with the current content and interactions.

| Page | Pattern to preserve | Where to start in this checkout |
| --- | --- | --- |
| Home | Cleantech Growth opens with the Nordiska jackets photograph. The desktop orbit and mobile carousel draw from the same highlight data. Below the hero and Nordiska Advantage section, the homepage continues with the service journey, industry explorer, About and the compact Locations map. | `src/pages/index.astro`, `src/data/cleantechHighlights.ts`, `src/components/main/HomeContent.astro` |
| Services | Services Journey presents Market direction, Commercial growth and Technical capability as three stages. Home and Services share the journey. Reuse the same service card on the journey and in related expertise on detail pages, with distinct actions for exploring the service and starting an enquiry. Keep Exploring Other Services as a contextual enquiry entry point. | `src/components/main/ServicesJourney.astro`, `JourneyServiceCard.astro`, `ServiceCards.astro`, `ExploringServices.astro`, `src/data/main/serviceStages.ts`, `src/data/main/serviceJourney.ts` |
| Industries | The overview uses the expanded Industries Explorer with jump links and alternating editorial panels for the three current sectors. Each panel groups applications, people and relevant services with links to the industry detail and a contextual enquiry. Home uses a compact industry selector. | `src/pages/industries/index.astro`, `src/styles/main/industries-explorer.css`, `src/components/main/signal-story/Industries.astro` |
| Locations | Locations Network uses a map with linked flags and country labels, followed by eight country sections. Preserve horizontal map exploration on phones and use the same map in the compact homepage teaser. Describe the markers as country-level connections. | `src/components/main/LocationsPage.astro`, `PresenceMap.astro`, `LocationsNetworkTeaser.astro`, `src/data/locationPreview.ts` |
| Contact | Keep the welcoming “Start a conversation” section and global contact options above the inline form. Reuse `GlobalContact.astro` for the lightbox’s “Prefer a direct conversation?” block. | `src/pages/contact.astro`, `src/components/main/GlobalContact.astro`, `EnquiryDialog.astro` |

Use `src/layouts/MainHomeLayout.astro` for the orbit homepage and `src/layouts/MainLayout.astro` for interior pages. Reuse `PageHero.astro` for interior editorial heroes and breadcrumbs where the existing route uses it. Build internal route and asset links with `withBase` from `src/utils/paths.ts` so they work both locally and in the published review preview.

## Typography

| Use | Existing treatment |
| --- | --- |
| Site typeface | Manrope, with Avenir Next and a sans-serif fallback in the shared body styles. Use the existing weights for the component being edited. |
| Editorial headings | Manrope at weight 500 with tight tracking. Interior page hero titles use `clamp(44px, 5vw, 76px)` and `-.06em` tracking. Homepage section headings commonly use `clamp(40px, 4.6vw, 66px)`, `-.055em` and `1.08` line height. Supporting headings vary by component. |
| Body copy | Generally 14–16px with a line height around 1.65–1.85. Follow existing text width limits and use the muted text colour for supporting copy. |
| Eyebrows and metadata | Small, tracked uppercase labels. Shared page eyebrows use Manrope. IBM Plex Mono is used for orbit labels, carousel metadata and footer labels where specified. |
| Controls | Use the nearest component’s weight and scale. Desktop header links use 14px bold text, reduced to 12px in the compact desktop layout. Enquiry labels use 14px at weight 600 and fields use 16px text. |

Sources are `approved.css`, `site.css`, `signal-content.css`, `enquiry.css` and the scoped styles in the header, carousel and footer.

## Colour palette

| Token or colour | Value | Existing use |
| --- | --- | --- |
| `--brand` | `#2856A3` | Primary actions, links, rules and enquiry focus outlines |
| `--night` | `#173462` | Dark menu and footer surfaces, dark hover for the shared primary button |
| `--accent` | `#83BCE5` | Light blue emphasis on dark surfaces, including the current fullscreen menu link |
| `--ink` | `#233F67` | Base text |
| `--muted` | `#586B87` | Supporting text |
| `--paper` | `#FBFCFE` | Near-white surfaces |
| `--ice` | `#EDF3FB` | Pale blue section surfaces |
| `--line` | `#CEDBEC` | Shared borders and dividers |
| Component pale blue | `#EAF0F7` | Homepage background, interior page heroes and enquiry accents |
| Enquiry field colours | `#FFFFFF`, `#B8CDE1`, `#E8F1FC`, `#527DB4` | White fields with pale blue borders, then a light blue fill and stronger border for entered or selected values |

Use white or light blue copy on navy and photo overlays as the existing component does. Match the local colour treatment in the orbit, footer and enquiry components, which have their own palette values.

## Spacing and layout

- Align content to the shared `.wrap` where the component uses it. Its maximum width is `1440px` and horizontal padding is `--pad: clamp(22px, 5vw, 90px)`.
- Standard `section.content` uses `95px` vertical padding on desktop and `60px` at `760px` and below. Homepage `.signal-section` uses `100px`, dropping to `64px` at `700px` and below. Contact’s welcome section uses `80px` on desktop and `55px` on mobile. Use the rhythm of the section you are editing.
- Keep headings, copy and actions aligned to the existing grid. Follow the closest row for spacing between a circular marker and its associated text. Use existing outlined circles for small action icons where the component already uses that treatment. Preserve the distinct spacing of rules, row dividers and text underlines.

## Buttons and links

- The shared `.btn` is a square-cornered, solid blue action with white bold text, typically `15px 22px` padding and a navy hover state. The enquiry submit control uses its own 48px minimum height and becomes full-width on mobile. Reuse the lighter CTA treatment already used in the navy footer invitation.
- Use the existing text-and-arrow pattern for secondary actions. Some `.link` instances carry a thin baseline rule. On hover and keyboard focus, apply the close underline to the label alone, typically at `4px` offset, and keep the arrow outside the decoration. Look for `.action-link-label` in `link-interactions.css` and the scoped rules for the component.
- Reuse `arrow-link.css`, `arrowLink.js` or the existing component’s variant for a circular arrow action. The standard circle is `52px` with a pale blue outline. Hover fills it with brand blue and switches the arrow to white. Compact instances size the circle locally. Keep visible keyboard focus and respect reduced-motion settings.

## Navigation and fullscreen menu

- Use the selected **Nordiska strokes** design, Option 1, with the slightly heavier strokes and added gap. The shared `.nav-current-strokes` draws two logo-inspired diagonal marks after the label using an `11px` width, `2px` stroke height, a `4px` offset for the second stroke and `skewY(-29deg)`. `Header.astro` and `navigation.js` place the marks for the current page or section using `aria-current`, including the parent section on detail routes.
- Reserve the strokes for the current route. On hover-capable devices, use a faint `1.5px` underline `3px` below the label at 38% of the text colour. Keyboard focus also keeps its visible outline. Current fullscreen links use the light blue accent and strokes. When another header section is open, keep the current route’s strokes and suppress its additional underline, as the shared rules do.
- Never show doubled underlines in the fullscreen menu. Use a single close underline on the link label, including on hover, keyboard focus and the pending state after click. Keep the thin row dividers as part of the menu layout. Check the cascade when the active link is also hovered or focused, and when clicking a destination or returning to the previous page.
- Reuse `Header.astro`, `Menu.astro`, `CloseButton.astro`, `navigation.js` and `link-interactions.css`. Keep the shared menu’s Escape, close control and focus handling.

## Contact fields and enquiry lightbox

- Reuse `EnquiryForm.astro`, `EnquiryDialog.astro`, `enquiry.css` and `contact.js`. Contact uses the same form instance inline and in the lightbox so entered values travel with it.
- Keep the distinction between the Contact navigation link, which opens the full page, and contextual actions, which open the lightbox when JavaScript is available. Give contextual actions real Contact URLs that carry their service, industry or location so they also work as page links. The current form prepares a local download. Keep the wording consistent with that behaviour until online submission is approved and implemented.
- Keep the blue focus treatment in both placements. The shared `:focus-visible` style uses a `2px` `#2856A3` outline with `3px` offset. Check keyboard focus, pointer or touch focus on text fields, and the appearance of a selected dropdown. Entered text and selected values use a light blue fill (`#E8F1FC`) with a stronger blue border (`#527DB4`), separate from the focus outline.
- Keep paired fields in the inline form at `761px` and above and stack them on mobile. The dialog arranges its form in two columns from `960px`, tightens its vertical spacing in short desktop windows, and fills the viewport at `760px` and below with safe-area padding.

## Responsive behaviour and homepage hero

| Range | Existing behaviour |
| --- | --- |
| Above `960px` | Shared desktop header at `96px` with inline navigation and the logo on the right. |
| `761px`–`960px` | Compact `80px` header with logo on the left and Menu control on the right. The desktop orbit still renders on the homepage. |
| `760px` and below | Mobile carousel replaces the orbit. Interior hero, editorial and contact layouts generally stack. Component-specific rules control card columns, spacing and narrow-width wrapping. |
| Short desktop windows | Orbit refinements at heights of `800px` and `650px` keep contextual copy and controls within view. |

**Desktop orbit.** Keep the existing `orbit-explorer` Signal theme. The opening view fills the stage with the selected image and slogan. Scrolling shifts to angled cards with the left detail panel and orbit controls. Selecting a card returns that highlight to the full-stage view and hides the left detail panel and orbit controls. Preserve the distinction between the slogan card, which carries no inline links, and the separate contextual panel, which can carry an enquiry link and related industries. Preserve the reduced-motion handling for the scroll animation. Start with `src/pages/index.astro`, `cleantech-home.js`, `orbit-short-screen.css` and `public/vendor/signal-orbit/orbit-explorer.js`.

**Mobile carousel.** Reuse `MobileHeroCarousel.astro` and `src/data/mobileHeroSlides.ts`. Keep the full-width, snap-scrolling slides with photography, navy gradient, readable heading and one contextual action per slide. Preserve swipe, arrow keys, previous and next buttons, disabled end states, the slide count and reduced-motion scrolling. Keep inactive slides out of the tab order and retain the site header above the carousel.

## Pending verification

- Final client approval for remaining illustrative photography could not be verified. Keep the imagery used by the current layout as the visual reference until approved replacements are available.
- Country markers and panels represent the Nordiska network. The formal office, representative or partner status and named contacts are still pending confirmation. See the [current content review](content-review.md) for those open items.

For each future UI change, inspect and reuse the closest live component, obtain approval for a new visual pattern or a redesign of an approved section, and verify the changed route at desktop and mobile widths using [the existing local server](http://localhost:4332/). See [AGENTS.md](../AGENTS.md) for the workflow.
