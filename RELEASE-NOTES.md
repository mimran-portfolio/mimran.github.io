# Portfolio publication release — 8 December 2026

## Recovered rather than replaced

The actual prior Codex working tree was recovered, including newer uncommitted additions beyond its original Git commit. A hash-verified private backup preserves it. Commit `6eb7420` records that complete recovered v2 working state in this copy. The original workspace and previous hosted site were not changed.

Preserved owner decisions: blue replaces green; expanded 17-case scope; only two selected MomSa images; Vemoo website credit explicitly includes AI assistance. Existing search, shortlist, contact brief, galleries and film remain.

## New implementation

- Refined real-work hero display with finite motion, keyboard selection, pointer gesture and reduced-motion handling.
- Dedicated By RAYA and Vemoo guide viewers with selected-page controls, zoom and text captions.
- Evidence-linked process composition; improved body/label readability and consistent blue UI states.
- Visible mobile gallery navigation; no-JavaScript mobile header fallback.
- Fixed Xcentric cover contrast and late enhancement layout shifts found in independent audits.
- Expanded CSS/bundle accounting; documented recovery, evidence traceability, tests and release limitations.

## Preview and publication

At the owner's direction, the project was published to `mimran34250-ai/mimran.github.io` on GitHub Pages. The successful Actions deployment is based on commit `7628b8d99e06952bbee5256a8e3bdb5e6b6630f9` and is available at https://mimran34250-ai.github.io/mimran.github.io/. The repository contains the site project and source needed to rebuild it; original client documents, customer screenshots, budgets, archive files and private review records remain excluded.

Publication does not independently establish permissions for selected client material, attribution, film/audio rights or third-party imagery. Audit scores are laboratory observations, not WCAG certification or field Core Web Vitals.

## Rollback

1. Keep a copy of the current release ZIP and its SHA-256 manifest before replacing any hosted build.
2. Build a separate copy of the previous source with the same approved `SITE_URL`, `BASE_PATH` and `PUBLIC_RELEASE=1` settings.
3. Run `npm run check` and `npm run test:deployment`; note that the latter restores a local review build, so run the approved public build again afterward.
4. Deploy the resulting `dist` using the host's normal versioned deployment, or restore its previous successful deployment.
5. Verify direct case links, search, gallery assets, contact destinations, robots and canonical URLs on that actual host.

For local source rollback, the recovered v2 snapshot is retained in this workspace's private backup and commit `6eb7420`. Restore into a separate directory; do not reset over uncommitted work. The published site can be rolled back by rerunning the workflow from a prior reviewed commit or reverting the repository to its prior published source.

