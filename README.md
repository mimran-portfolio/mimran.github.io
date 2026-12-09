# Muhammad Imran — selected work

Published release · 8 December 2026. A responsive portfolio with 17 selected cases, 23 pages plus a custom 404, and a soft cobalt-blue accent. Source documents and owner-only research stay outside this project.

## Open the preview

Node.js 22 or newer is required. On Windows, double-click `START-PREVIEW.cmd`, then visit **http://127.0.0.1:4173/**. The ZIP includes a built `dist/`, so previewing needs no package installation. Keep the terminal open; Ctrl+C stops it.

To edit and rebuild:

```text
npm ci --ignore-scripts
npm run build
npm run check
npm run preview
```

The server binds only to 127.0.0.1 and serves `dist/`. Use HTTP, not a direct file link. Rebuild and reload after edits.

## What works

- Global search with Ctrl/Cmd+K and typo-tolerant matching.
- Category filters, query URLs, grid/list views, A–Z sorting and a saved-work shortlist stored on the visitor's device.
- PhotoSwipe galleries with zoom, touch support, captions, keyboard controls and direct image-link fallbacks.
- Mobile navigation, case contents, reading progress and back-to-top controls.
- A tactile project display with keyboard selection, pointer gestures and reduced-motion fallbacks.
- Dedicated By RAYA and Vemoo guideline viewers with page navigation and zoom.
- Finite Motion/native animations, an evidence-linked process section and visible mobile gallery controls.
- A project brief builder that opens an email draft or copies the brief. It does not send messages or store submissions on a server.
- Home, Work, About, Services, Experience and Contact pages, plus individual cases and a custom 404.

New cases include ORKA, NAYAB, Kurtlar and Mumtaz Skin. Little Family includes the recovered creative-history analysis. By RAYA includes additional strategy and website-audit evidence. Vemoo credits the website built from scratch with AI assistance, confirmed by Muhammad Imran. MomSa is one case with two selected gallery images.

## Update content

`data/site.json` owns contacts. `data/projects.json` owns case content. Preserve unique slugs, real image dimensions, captions and alt text. Supported categories: Web & ecommerce, Performance marketing, Brand identity, Creative strategy, Social & content, Research & planning and Editorial.

Reviewed assets go in `public/assets/<slug>/`. Keep source documents, private reports, budgets and account IDs out of this repository. `sourcesVerified` means source-traced or explicitly owner-confirmed; it is not independent client verification.

Templates are in `scripts/build.mjs`; styles in `public/styles.css` and `public/enhancements.css`; interactions in `src/client.js`. esbuild bundles the scripts and loads the gallery engine on demand. Runtime assets and fonts are hosted locally. No CDN, analytics, AI API key or paid service is required.

## Hosting and checks

The site is published on GitHub Pages at https://mimran-portfolio.github.io/mimran.github.io/ from `mimran-portfolio/mimran.github.io`. The manual `.github/workflows/pages.yml` workflow builds the production site; its current base path is `/mimran.github.io`. `PUBLIC_RELEASE=1` enables indexing and requires `SITE_URL` to be an HTTPS origin. `BASE_PATH` supports a project path such as `/portfolio`; root-domain hosts leave it empty. See `HOSTING.md` for the recorded release details and update steps.

`npm run test:deployment` checks root/subfolder builds, links, canonical URLs, search URLs, sitemap and withdrawn-file cleanup. It restores the local noindex build. `npm run check` validates the current output.

## Review status

The owner directed publication to the public repository above on 8 December 2026. The private `Portfolio_Review_Dossier` and source documents remain outside the public repository. Three additional proposals with unclear personal attribution remain in the private review bundle instead of appearing as claimed client work. Publication reflects the owner's instruction; it is not independent confirmation of client permissions or third-party rights.

Default builds use noindex/nofollow, which is not access control. Keep drafts local or behind authentication. No invented results, testimonials or contact delivery are presented.

See `checks.json`, `deployment-checks.json` and the separate QA report for performed checks and limits. Measured Lighthouse results are in the separate private QA bundle and DELIVERY.md. They are lab results, not screen-reader certification or real-device Safari/Firefox testing. Library notices are in `public/THIRD_PARTY_NOTICES.txt`; the supplied Manrope license is retained with the font. Brand artwork retains its respective owners' rights.

See `RELEASE-NOTES.md` for recovery, publication and rollback, and `MOTION-AND-DESIGN.md` for the interaction inventory and fallbacks.

## Case-study evidence

The 17 selected case pages now lead with galleries beneath each cover. They show supplied creative, selected strategy and audit pages, source-derived planning visuals, account snapshots and newsroom case-study material. Captions distinguish delivered work from proposals and explain what a screenshot does and does not prove. The site does not claim results that the supplied evidence cannot verify. See PROOF-REVIEW.md for the evidence map and publication notes.
