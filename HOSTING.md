# Hosting the portfolio

Checked 8 December 2026. This static site needs no paid backend or AI subscription to run. GitHub Pages is now the active host.

## GitHub Pages — recommended

The live repository is `mimran34250-ai/mimran.github.io`; its GitHub Pages source is **GitHub Actions**. The successful `Publish portfolio to GitHub Pages` run published commit `7628b8d99e06952bbee5256a8e3bdb5e6b6630f9` at https://mimran34250-ai.github.io/mimran.github.io/. Because the account is `mimran34250-ai` and the repository is `mimran.github.io`, this is a project site and its address includes `/mimran.github.io/`. GitHub Pages availability and limits are documented [here](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

For updates, edit the source and run **Actions → Publish portfolio to GitHub Pages → Run workflow** again. The workflow is manual by design.

The workflow installs pinned dependencies, obtains the Pages origin and base path, builds, checks and uploads only `dist/`. It uses the built-in GitHub token; no credential belongs in source. [Official custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Configure a custom domain in Pages first so the action returns its URL. Domain registration may cost money even when hosting is free.

## Cloudflare Pages — alternative

The free plan allows 500 builds per month and 20,000 files, with a 25 MiB maximum per asset. This portfolio fits those limits. [Official Pages limits](https://developers.cloudflare.com/pages/platform/limits/)

Connect the approved repository. Build command: `npm run build`. Output directory: `dist`. Use Node 22 or newer. Set `PUBLIC_RELEASE=1`, `SITE_URL` to the exact HTTPS site origin and leave `BASE_PATH` empty. The same root-path build can be uploaded through Direct Upload. Resolve disclosure decisions before making the preview public; noindex is not privacy protection.

## ChatGPT Sites

The connected Sites tools offer a separate hosting workflow. This project has not been registered or deployed through Sites. Free hosting or account charges have not been verified, so no promise of free Sites hosting is made. This static portfolio does not require an OpenAI API integration.

## Verify the real deployment

On the live site, direct case URLs, search, gallery loading, contact links and the deployed By RAYA page were checked after publishing. For future changes, also check mobile layout and social previews; confirm the sitemap and canonical links use the active domain. The successful Actions run is the deployment record.

