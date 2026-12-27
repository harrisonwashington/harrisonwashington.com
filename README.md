# harrisonwashington.com — Astro site

Personal website of **Harrison Washington**, Senior Infrastructure & Modern
Workplace Engineer in Sacramento, California. Serves two audiences: employers
hiring for senior infrastructure / modern workplace roles, and consulting
clients of Washington-Systems.

Built with [Astro](https://astro.build) as a fully static site and designed to
deploy on [Netlify](https://www.netlify.com). No client-side JavaScript
framework, no web fonts, no trackers — just HTML, CSS, and structured content
data.

## Run locally

Requires Node.js 18.17+ (developed on Node 24).

```bash
npm install     # install dependencies (astro + @astrojs/sitemap)
npm run dev     # dev server with hot reload → http://localhost:4321
npm run build   # production build → dist/
npm run preview # serve the production build locally
```

### Or with Docker / Podman (no host Node.js needed)

A `compose.yaml` is included. From this folder:

```bash
docker compose up   # or: podman compose up
```

Then open http://localhost:4321. The project folder is bind-mounted, so
edits on the host hot-reload; `node_modules` lives in a named volume.
The port is bound to `127.0.0.1` only. Stop with Ctrl+C, then
`docker compose down` / `podman compose down`. On SELinux systems, if
Podman reports permission errors on the mount, change `.:/app` to
`.:/app:Z` in `compose.yaml`. To run a production build in the container:
`docker compose run --rm web sh -c "npm ci && npm run build"` (swap in
`podman` as needed); `dist/` appears in this folder.

## Project structure

```
site/
├── astro.config.mjs        # site URL + sitemap integration
├── package.json
├── public/                 # copied to dist/ verbatim
│   ├── Harrison-Washington-Resume.pdf
│   ├── favicon.svg         # HW monogram
│   ├── og.png              # 1200×630 social sharing image
│   ├── robots.txt
│   ├── _redirects          # Netlify: .html variants → clean URLs (301)
│   └── _headers            # Netlify: security + cache headers
└── src/
    ├── data/               # ← EDIT CONTENT HERE
    │   ├── site.ts         # name, contact details, nav, metrics, specialties, impact stories
    │   ├── roles.ts        # work history + education
    │   ├── skills.ts       # grouped skills
    │   ├── services.ts     # consulting services + process
    │   └── resources.ts    # learning resources (27 links)
    ├── components/
    │   ├── Header.astro    # sticky header, CSS-only mobile nav (no JS)
    │   ├── Footer.astro    # auto-updating copyright year
    │   └── CtaBand.astro   # contact call-to-action band
    ├── layouts/
    │   └── BaseLayout.astro # SEO meta, canonical, Open Graph, JSON-LD
    ├── pages/
    │   ├── index.astro          # /
    │   ├── experience.astro     # /experience
    │   ├── consulting.astro     # /consulting
    │   ├── about.astro          # /about
    │   ├── learning.astro       # /learning
    │   ├── contact.astro        # /contact (Netlify form)
    │   ├── contact/thanks.astro # /contact/thanks (noindex)
    │   └── 404.astro            # branded 404
    └── styles/
        └── global.css      # design system (dark green-black + terminal accents)
```

## Editing content

Almost everything a visitor reads lives in `src/data/*.ts` as plain
structured data — no need to touch markup for routine updates:

- **Contact details, nav, headline metrics, specialties, impact stories** →
  `src/data/site.ts`
- **Add or edit a job** → `src/data/roles.ts` (set `featured: true` to also
  show it in the homepage timeline)
- **Skills** → `src/data/skills.ts`
- **Consulting services / process** → `src/data/services.ts`
- **Learning links** → `src/data/resources.ts` (one object per link)
- **Resume** → replace `public/Harrison-Washington-Resume.pdf` (keep the
  filename, or update `resumePath` in `src/data/site.ts`)
- **Page copy** (hero, about narrative, etc.) → the matching file in
  `src/pages/`
- **Colors / type / spacing** → CSS variables at the top of
  `src/styles/global.css`

After editing, run `npm run build` to confirm everything still compiles.

## Contact form (Netlify Forms)

The `/contact` form is a [Netlify Form](https://docs.netlify.com/forms/setup/)
(`name="contact"`, honeypot spam protection, inquiry-type select). It is
**inert until the site is deployed to Netlify** with form detection enabled
(Site settings → Forms → Enable form detection, then redeploy). Submissions
then appear in the Netlify dashboard under **Forms**, where email
notifications can be configured. The form posts to `/contact/thanks`.

Locally, submitting the form will not deliver anything — use the email link
instead.

## Deploying to Netlify

1. Push this `site/` directory to a Git repository (GitHub/GitLab/Bitbucket),
   or drag-and-drop the `dist/` folder for a manual deploy.
2. In Netlify, create/import the site with:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Base directory:** `site` (only if the repo root is the parent folder)
3. Add the custom domain `www.harrisonwashington.com` and let Netlify
   provision HTTPS. Keep the apex → `www` redirect so the canonical host
   matches `site` in `astro.config.mjs`.
4. Enable form detection (above) and redeploy once so the contact form
   registers.
5. Verify: `/about.html` redirects to `/about`, `/robots.txt` and
   `/sitemap-index.xml` resolve, a bogus URL shows the branded 404, and a
   test form submission lands in the Forms dashboard.

## Design notes

Hybrid direction: clean, credible professional layout with terminal accents
evolved from the original black/green monospace site — monospace eyebrow
labels (`~/ section`), green highlights, and a subtle terminal panel in the
hero. Dark theme only, system font stacks, skip link, visible focus states,
`prefers-reduced-motion` support, and a CSS-only mobile menu (zero required
JavaScript).
