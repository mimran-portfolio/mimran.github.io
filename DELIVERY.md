# Local release candidate — 8 December 2026

## What is included

The recovered portfolio is preserved and refined as an actual static site. It contains **17 distinct case studies**, plus Home, Work, About, Services, Experience and Contact routes, with a custom 404 page. The case list covers By RAYA, Xcentric, ORKA Furniture, Little Family, Vemoo, NAYAB, Root & Remedy, Kurtlar, Mumtaz Skin, Clazona Beauty, MomSa, NumNumm, Digitale Ventures, IK Group, WoodWorth Furniture, TMG Interior & Branding and Dunya News.

The blue direction and later approved content remain intact. New work adds a real-work hero selector with restrained motion, better process storytelling, By RAYA/Vemoo brand guide viewers, larger labels, and mobile gallery navigation. Search, filters, saved work, case routes, Vemoo film and the email-draft brief flow remain functional.

## Run locally

1. On Windows, double-click `START-PREVIEW.cmd`.
2. Open `http://127.0.0.1:4173/`.
3. Keep its terminal window open while viewing. Press Ctrl+C to stop the server.

Node.js 22+ is needed to rebuild. To edit and verify:

```text
npm ci --ignore-scripts
npm run build
npm run check
npm run test:deployment
```

`npm run test:deployment` builds both root and `/portfolio` release paths, checks generated links and metadata, then restores the local noindex build. No production deployment has happened.

## Verification results

- 23 substantive routes plus the 404 are generated; all HTML pages have a unique title, one H1, descriptive metadata and a skip link.
- `npm run check`: 734 internal references and 59 image elements checked; no failures. The 1.75MB initial JavaScript is **21.8 KB gzip**, the separately loaded gallery code is 17.4 KB gzip, total CSS is 16.1 KB gzip, and public WebP assets total 2.89 MB.
- `npm run test:deployment`: root and `/portfolio` release builds, canonical URLs, search URLs, sitemap, and stale-file cleanup passed.
- Lighthouse 13.7 mobile, three runs each: Home performance median **99**, Work median **97**; By RAYA median **97** in a prior three-run set. Home desktop performance **100**. After refinement, sampled accessibility, best-practices and desktop/home scores were 100; local SEO is **66 because this review build intentionally sets noindex**.
- Across the mobile 412px Lighthouse runs, Home LCP was 1.36–1.51s, Work was 1.52–2.05s; fixed Work CLS was 0 in all three repeat runs. These are emulated lab results, not real-user Core Web Vitals.
- Fresh responsive checks cover Home, Work, About and Services at widths 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels: no horizontal overflow or missing visible images in the checked views.
- Local HTTP checks cover all generated routes, 404, HEAD/GET, malformed URLs, path traversal, methods and video byte ranges. Security review found zero npm advisories across 33 resolved packages and no matches in its targeted secret scan.
- Keyboard checks covered the mobile menu and focus wrap, search and Escape return, Work search/filter/query/back/reset/sort, hero project selection and the By RAYA guide viewer at mobile width.

The independent detailed source/evidence/review material is in the separate `Portfolio_Review_Dossier.zip` deliverable. Physical iOS/Android, Safari/Firefox, screen-reader, 200/400% zoom, live reduced-motion preference, full offline/no-JavaScript interaction, and host-level deployment tests were not completed. Lighthouse accessibility does not certify WCAG conformance.

## Publication and permissions

The owner directed public release on GitHub Pages on 8 December 2026. The live site is https://mimran-portfolio.github.io/mimran.github.io/, in https://github.com/mimran-portfolio/mimran.github.io. The deployment was rebuilt by the `Publish portfolio to GitHub Pages` Actions workflow after the account rename. Local builds still use `noindex,nofollow`; this is not access control. Public release does not independently verify client permissions, role attribution, third-party/editorial/mockup imagery or Vemoo film/audio permissions. The private review bundle and source documents are excluded from the repository. The preview itself uses supplied contact links. It sends no contact data from a server; the project brief only opens an email draft or copies text.

For updates, edit the project and run `.github/workflows/pages.yml` manually. GitHub Pages uses the **GitHub Actions** source and publishes the project path `/mimran.github.io`. See `HOSTING.md` for the recorded setup and `RELEASE-NOTES.md` for rollback.

## Case-study evidence update — 9 December 2026

The selected evidence now appears immediately beneath the cover on all 17 case pages, before the case narrative. The galleries combine supplied creative, selected pages from strategy and audit documents, source-derived planning diagrams, dated account snapshots and the newsroom case-study excerpt. Captions mark proposals and recommendations as such and avoid claiming execution, attribution or results beyond what each source establishes. The Mumtaz, NAYAB, Clazona and NumNumm visuals are concise summaries derived from the supplied source files.

The public build now includes these selected image assets. The full source documents, private review dossier, raw lead data, budgets and source archives remain outside the website repository. The publication reflects the owner’s instruction; client permissions, third-party rights and underlying outcome claims have not been independently verified. `npm run test:deployment` checks that public case pages reference their supplied evidence, that explicitly review-only assets stay excluded, and that the galleries precede the narrative.
