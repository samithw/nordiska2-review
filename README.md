# Nordiska Solutions — client revisions

Production-only Astro site copied from `samithw/nordiska2` at commit
`8fdd804fed3c87a8550a25772eb4505840663305` (2 November 2026).
The original repository and its GitHub Pages deployment remain independent.

- Original site: https://samithw.github.io/nordiska2/
- This site's deployment: https://samithw.github.io/nordiska2-review/

## Development

Use Node.js 24, matching CI.

```sh
npm ci
npm run dev
```

```sh
npm run check
npm run build
npm run preview
```

## Structure

The build produces 20 pages: Home, About, Services, eight service details,
Industries, five industry details, Locations, Contact and Privacy.
Classic pages, concept galleries, alternate homepages and unused experiments
have been removed from the current source tree. The existing design, content,
desktop orbit and mobile carousel are retained.

- `src/pages/`: production routes.
- `src/components/main/`, `src/layouts/`: production components and page shells.
- `src/styles/main/`, `src/scripts/main/`: production styling and interactions.
- `src/data/`: company content, services, industries and homepage slide content.
- `public/`: logos, imagery, map and the orbit component.
- `docs/`: content review and image provenance.

Some retained CSS classes contain historical design names; they support the
current production design and do not expose experimental pages.

## GitHub Pages

`.github/workflows/deploy.yml` checks, builds and deploys pushes to this
repository's `main` branch. Pages must use GitHub Actions as its build source.
GitHub Actions builds use `/nordiska2-review/`; local development uses `/`.
`src/utils/paths.ts` keeps internal links and assets relative to that base.

This repository's workflow deploys only this repository's Pages site. It does
not publish to or modify `samithw/nordiska2`.

## Enquiries and launch readiness

The contact form validates an enquiry and downloads a text copy; it does not
send or store it. Connect an approved submission endpoint and update the privacy
notice before enabling online enquiries. Client confirmation of service claims,
locations and imagery is still needed; see `docs/content-review.md`.
