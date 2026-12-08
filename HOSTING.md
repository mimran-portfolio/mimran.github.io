# Hosting the portfolio

Checked 6 December 2026. This static site needs no paid backend or AI subscription to run.

## GitHub Pages — recommended

Pages is available for public repositories on GitHub Free. Upload only the reviewed `portfolio` project; repository contents will be public. Keep the private review bundle and Downloads originals out. [Official availability and limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

1. Create a public repository, for example `portfolio`, in your chosen GitHub account.
2. Upload the source including `.github/workflows/pages.yml`, `package.json`, `package-lock.json`, `scripts`, `src`, `data` and `public`. Exclude `.git`, `node_modules`, `.sites-runtime` and private evidence. The workflow generates `dist`.
3. In **Settings → Pages**, choose **GitHub Actions** as the build source.
4. After reviewing the displayed cases, open **Actions → Publish portfolio to GitHub Pages → Run workflow**.
5. The deployment shows the actual URL. A project repo normally uses `https://YOUR-ACCOUNT.github.io/portfolio/`; an account-site repo uses `https://YOUR-ACCOUNT.github.io/`. These are examples, not claimed live URLs.
6. For updates, edit the source and run the workflow again. Add a `push` trigger later if you want automatic publishing from a release branch.

The workflow installs pinned dependencies, obtains the Pages origin and base path, builds, checks and uploads only `dist/`. It uses the built-in GitHub token; no credential belongs in source. [Official custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Configure a custom domain in Pages first so the action returns its URL. Domain registration may cost money even when hosting is free.

## Cloudflare Pages — alternative

The free plan allows 500 builds per month and 20,000 files, with a 25 MiB maximum per asset. This portfolio fits those limits. [Official Pages limits](https://developers.cloudflare.com/pages/platform/limits/)

Connect the approved repository. Build command: `npm run build`. Output directory: `dist`. Use Node 22 or newer. Set `PUBLIC_RELEASE=1`, `SITE_URL` to the exact HTTPS site origin and leave `BASE_PATH` empty. The same root-path build can be uploaded through Direct Upload. Resolve disclosure decisions before making the preview public; noindex is not privacy protection.

## ChatGPT Sites

The connected Sites tools offer a separate hosting workflow. This project has not been registered or deployed through Sites. Free hosting or account charges have not been verified, so no promise of free Sites hosting is made. This static portfolio does not require an OpenAI API integration.

## Verify the real deployment

On the actual domain, check direct case URLs, search, gallery loading, contact links, mobile layout and social previews. Confirm the sitemap and canonical links use that domain. No host account or public repository has been created by this package.
