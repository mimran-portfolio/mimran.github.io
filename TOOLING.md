# Open-source tooling

Research checked 6 December 2026. The existing static generator remains suitable for the portfolio.

| Tool | Pinned version | Purpose |
| --- | --- | --- |
| [Fuse.js](https://github.com/krisk/Fuse) | 7.5.0 | Local typo-tolerant search |
| [PhotoSwipe](https://github.com/dimsemenov/PhotoSwipe) | 5.4.4 | Responsive galleries, touch, zoom and keyboard controls |
| [Motion](https://github.com/motiondivision/motion) | 15.0.1 | Restrained native animation using its small entry point |
| [esbuild](https://github.com/evanw/esbuild) | 0.28.2 | Bundling, minification and lazy gallery loading |

Packages are pinned with integrity hashes in `package-lock.json`. PhotoSwipe's stable v5 is used; its v6 development notice was not treated as a finished release. Notices are in `public/THIRD_PARTY_NOTICES.txt`.

[Astro](https://github.com/withastro/astro) was considered for future larger-scale content publishing. The current generator already supplies full static HTML and separate case pages. A framework migration, database, paid search backend or AI API would add little to the requested visitor experience.

`checks.json` reports actual bundle sizes. The PhotoSwipe engine loads only when a gallery opens. All runtime scripts, styles, fonts and media use the same host.
