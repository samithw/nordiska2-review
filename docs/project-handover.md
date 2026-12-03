# Nordiska Solutions project handover

Work mode to Codex mode · Snapshot recorded 3 December 2026

## Objective and current status

Nordiska Solutions helps Nordic and international cleantech companies reach new markets, partners and customers. The website leads with **services and expertise**. Industry pages help visitors find the relevant applications and support. The project turns the approved visual direction into a multipage Astro site and gives the client a separate review deployment.

The active branch is a client-review revision with 14 site pages. It shares a three-stage Services Journey across Home and Services and provides four service detail pages, three industry detail pages, a Locations network and a contextual enquiry form. The current service and industry names and scope are recorded in [content-review.md](content-review.md). Treat that structure as the implemented review baseline. Final client sign-off on the revised taxonomy, all service claims and launch readiness could not be verified.

The enquiry interface is ready for review. It carries service, industry or location context into a shared form and prepares a text-file download. Actual sending, routing and the final privacy notice are pending.

## Repository, working copy and deployment

| Item | Handover value |
| --- | --- |
| Repository | [`samithw/nordiska2-review`](https://github.com/samithw/nordiska2-review), remote `origin`. The original `samithw/nordiska2` is a separate project and deployment. |
| Local folder | `/Users/samithw/Documents/ChatGPT/nordiska2-review` |
| Active branch | `codex/services-enquiry-update`. Local `HEAD` was `923df0d`. The local remote-tracking ref was `0cbff25`, one commit behind. `main` and local `origin/main` pointed to `1eabc65`, the base of the 10 review commits. Remote tips were inferred from local refs. |
| Stack and local review | Static Astro with Node.js 24 in CI. Use `npm run check` and `npm run build` when validating code changes. The existing Node listener at [localhost:4332](http://localhost:4332/) was confirmed to belong to this checkout. Reuse it for browser checks. |
| Main Pages site | [samithw.github.io/nordiska2-review/](https://samithw.github.io/nordiska2-review/), built from `main` at `/nordiska2-review/`. |
| Branch Pages preview | [samithw.github.io/nordiska2-review/preview/](https://samithw.github.io/nordiska2-review/preview/), the reference for visual review. The branch workflow sets `SITE_BASE_PATH=/nordiska2-review/preview` and `SITE_PREVIEW=true` for the preview build and marks it `noindex`. Use `withBase` for internal paths. |

Use GitHub Actions as the Pages source. The branch’s [deployment workflow](../.github/workflows/deploy.yml) builds `main` and the selected `preview_ref` into one Pages artifact. For a manual preview deployment, run **Deploy to GitHub Pages** from `codex/services-enquiry-update` with the intended branch or commit as `preview_ref`. The older workflow on `main` publishes only the root site and can replace the combined artifact. Follow the [README preview instructions](../README.md#services-and-enquiry-branch-preview) when updating Pages. The exact commit serving the published preview was not independently verified for this handover.

### Work already in progress locally

- `src/scripts/main/cleantech-home.js` has uncommitted changes that loosen desktop orbit headline tracking to `-.025em` and set the contextual side-box copy tracking to `normal`. The **Compare Orbit Text Spacing** conversation records Samith asking for looser text in both places and reporting that it still looked squeezed at one review point. The current values match the later trial. Final visual approval and deployment of these values could not be verified.
- `package.json` and `scripts/stop-dev.mjs` contain a local `npm run stop` helper. The script targets port `4332` and checks the Node listener’s working directory. Treat it as work in progress. Its stop behaviour was not exercised during handover.
- At the snapshot, `AGENTS.md`, the design guide, the UI review report and the development-only navigation and Locations comparison files were untracked. The comparison routes are `/design-preview/navigation/` and `/design-preview/locations/enquiries/`. Preserve all existing work while deciding what to record in Git.

## Decisions and working preferences

Read [AGENTS.md](../AGENTS.md) before starting work and [design-standards.md](design-standards.md) before making UI changes. The design guide owns component references, typography, colours, spacing, responsive behaviour and interaction details.

| Status | Decision or preference |
| --- | --- |
| Approved visual direction | Preserve the Cleantech Growth desktop orbit, the Nordiska jackets opening photo and the matching mobile photo carousel. Desktop orbit cards can open fullscreen. Keep links in the separate contextual panel and hide the left details when the image and slogan fill the stage. Later ideas about projects or testimonials in the orbit are suggestions. |
| Approved navigation | Use **Nordiska strokes** (Option 1) with slightly more weight and space. Samith confirmed strokes on the current route, a faint close underline on hover and retention of thin fullscreen-menu row dividers. Menu link decoration should have one underline on the label. The **Orbit marker**, **Journey path** and **Cut corners** were comparison options that were not selected. |
| Requested Services Journey refinements | Keep Home and Services scroll cues consistent. Match the gap around the scroll marker to the numbered markers. Align the Exploring Other Services text to the circular marker, match its size to the numbered circles, use simple chevrons and tighten vertical spacing slightly. These came from Samith’s annotations and follow-up confirmations. |
| Requested CTA and contact treatment | Keep the welcoming Contact intro and the lightbox’s **Prefer a direct conversation?** block. Match the inline form’s blue focus and selected styling to the lightbox. Keep hover underlines close to the label and away from adjacent icons. Samith asked for the footer invitation copy and button to align with the Expertise column. |
| Requested contact channels | Samith requested WhatsApp in the footer, Contact and lightbox, and accepted the visible LinkedIn label `linkedin.com/nordiska-solutions`. The footer contact links use a consistent 13px size. The review suggestion to label phone and WhatsApp more clearly concerns their presentation. |
| Pending design decisions | No explicit selection was found for the heavier filled arrow treatment on Locations versus the outlined published treatment, a two-column mobile footer, or a split between client country and target market on the form. The local comparison routes show options for review. |

Samith prefers incremental changes that reuse the closest existing Nordiska component. Inspect the browser and source first, ask before introducing a new visual pattern or redesigning an approved section, and verify desktop and mobile on the existing `4332` server. Check repository, folder and branch before editing. Earlier conversations documented a wrong-checkout edit and confusion caused by multiple Astro listeners. For visual reviews, report reproducible issues separately from design opinions and wait for direction before applying review suggestions.

## Recent changes and why

| Change | Reason and resulting behaviour |
| --- | --- |
| Service and industry structure | Consolidated overlapping commercial services under Go-to-Market Strategy and grouped the four remaining detail services into three stages. Restored full detail content, shared the service-card component across the journey and related expertise, and kept separate actions for reading and enquiring. Industries were grouped into three current sectors. Retired URLs redirect to their replacements. |
| Journey and Exploring Other Services | Reused the journey across Home and Services, aligned headings and markers, balanced cards, and carried the path through to contextual options for opportunities, sourcing and other needs. This gives visitors an enquiry route when their needs cross service categories. |
| Shared enquiry | One form powers Contact and the lightbox. Enquiry links carry context, and on Contact the form moves into the lightbox without losing the draft. Added conditional requirement fields, selected-state styling and direct-contact options. The form remains download-only. |
| Locations, footer and links | Refined the eight country sections, tightened spacing and aligned sitewide footer invitations with the directory. The linked country map remains shared with Home. Added WhatsApp and LinkedIn and applied label-only interaction styling to links across the site. |
| Navigation and preview | Added the selected current-route strokes, distinguished the active route from an opened section and refined fullscreen menu link feedback. The combined Pages workflow lets the client review the branch while keeping `main` at the root URL. |

## Open items and next steps

1. **Review verified UI issues.** The earlier audit found a doubled underline on the fullscreen menu’s featured link, only 4px of clearance after the current-route strokes at 961px, clipped long selections at 390px with a readable fallback line, and phone and WhatsApp rows that look nearly identical. See [ui-review-findings.md](ui-review-findings.md) for reproduction details and proposed fixes. Recheck against the latest checkout before editing.
2. **Confirm design choices.** Review the uncommitted orbit text-spacing trial on an ordinary desktop and a short laptop viewport. The audit recommends the quieter outlined Locations arrow and suggests restoring two columns for shorter mobile footer groups where space permits. Both are suggestions. The audit found that the new Services Journey sections and enquiry lightbox fit the existing design.
3. **Resolve form scope and launch readiness.** Confirm whether the Location field denotes the visitor’s country or target market, which countries it should offer and whether both fields are needed. The existing control uses the Nordiska Locations list and can be preselected by a country link. Agree the enquiry recipient, routing, submission endpoint and privacy notice before enabling sending.
4. **Complete content sign-off.** Consult [content-review.md](content-review.md) for the pending Training material, service claims and deliverables, company milestones, country contact status, imagery and other client inputs. The country list is documented as client-approved. Office or representative status and named contacts remain separate checks.
5. **Prepare the next client preview when requested.** Identify which local edits and docs should travel with the branch, review the diff, and verify the agreed commit with Astro checks and desktop/mobile browser checks. Follow the branch workflow for any authorised preview deployment.

## Documentation and evidence

| Document | Use it for |
| --- | --- |
| [AGENTS.md](../AGENTS.md) | Codex’s editing and verification instructions for this checkout. |
| [design-standards.md](design-standards.md) | Approved visual reference, shared components, styling rules and responsive behaviour. |
| [ui-review-findings.md](ui-review-findings.md) | Prior desktop/mobile review. Verified observations and design suggestions have separate sections. |
| [README.md](../README.md) and [deploy.yml](../.github/workflows/deploy.yml) | Local commands, shared form ownership, Pages configuration and manual preview steps. |
| [content-review.md](content-review.md) | Current editorial scope, source mapping and outstanding client confirmations. |
| [locations-preview-content.md](locations-preview-content.md) | Country list, map and image provenance, and limits on claims about the local network. |
| [focused-preview-photo.md](focused-preview-photo.md) and [jacket image edit prompt](image-edits/cleantech-growth-jackets.txt) | Source and edit history for the homepage opening photo. |

This handover draws on the visible project thread, retrieved excerpts from earlier conversations about orbit spacing, navigation, Services Journey annotations and contact links, and the local Git history and project docs. Full transcripts and some client approvals were unavailable. The original checkout’s content and site-version notes informed the design guide as historical references. The documents in this checkout are sufficient to resume the project without that checkout.
