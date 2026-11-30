# Eddy's Mobile Physio

Website for [Eddy's Mobile Physio](https://eddysmobilephysio.com), in-home physiotherapy in Guelph, Kitchener, Waterloo, Cambridge and Rockwood.

Built with [Astro](https://astro.build/) and [Tailwind](https://tailwindcss.com/) on the [blackspike astro landing page](https://github.com/blackspike/blackspike-astro-landing-page) theme (CC BY 4.0). Content is edited with [Sveltia CMS](https://sveltiacms.app/).

## Editing the site

Open `/admin/` on the site (for now the demo at https://salsacircle.com/admin/) and sign in with GitHub.

- **Blog posts**: "New Blog post", fill in title, summary, date, cover image and the post, then Save. Turn on **Draft** to save without publishing.
- **Site content**: contact details, booking link, menu, home page text, services, treatments, what to expect, testimonials and FAQ.

Every save is a commit to `main`, and the site rebuilds and redeploys in about a minute.

## Where things live

| What | Where |
| --- | --- |
| Blog posts | `src/content/blog/<slug>/index.md`, with that post's images in the same folder |
| Home page and settings text | `src/data/*.json` |
| Home page images | `src/assets/images/` |
| Editor configuration | `public/admin/config.yml` |
| Icons the editor can pick from | `src/lib/icons.ts` (and the icon options in `public/admin/config.yml`) |
| Towns on the service area map | `src/lib/serviceArea.ts` |
| Redirects from the old Squarespace URLs | `astro.config.mjs` |

Text fields accept Markdown (`**bold**`, links).

## Running locally

```sh
pnpm install
NODE_ENV=development pnpm dev --port 4321
```

Open http://localhost:4321/. `NODE_ENV=development` matters if your shell exports `NODE_ENV=production`: Astro's dev image endpoint returns 500s without it.

To try the editor locally, open http://localhost:4321/admin/index.html in Chrome or Edge, choose **Work with Local Repository** and pick this folder. Saves write straight to the files here.

## Deploying

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.

The editor signs in through the Sveltia auth worker at `sveltia-cms-auth.tiedye1.workers.dev`. If that worker restricts domains (`ALLOWED_DOMAINS`), the site's domain must be on its list.

## Demo on salsacircle.com

This repo is currently published from `eventistca/site-salsacircle.com`, so the demo is at https://salsacircle.com. Every page carries `noindex` until the site is on eddysmobilephysio.com, so the demo never competes in Google with Eddy's real site.

## Moving to eddysmobilephysio.com

1. In `astro.config.mjs`, set `site` to `'https://eddysmobilephysio.com'`. This also turns on search engine indexing.
2. In `public/admin/config.yml`, set `repo` to the repo that will host it and `site_url` to `https://eddysmobilephysio.com/`.
3. Add the custom domain under **Settings → Pages** and point the DNS at GitHub Pages.
4. Add `eddysmobilephysio.com` to the auth worker's allowed domains, if it has a list.

The old Squarespace URLs (`/about`, `/services`, `/contact` and the old blog post URLs) redirect to their new pages.
