# Portfolio

Personal site for Arvinder Mundra: a home page (experience, skills, education, projects) plus a
case-study page for three of the four flagship projects with the key decisions, measured results or security controls, and test/CI notes.

## Run locally

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # client build + server build + prerender into dist/
npm run preview  # serve dist/ at http://localhost:4173
```

Requires Node.js 20.19+, 22.13+ or 24+. Unknown URLs return a plain 404 in preview; Vercel serves `dist/404.html`.

## How it is built

`npm run build` runs three steps:

1. `vite build` builds the client bundle into `dist/`.
2. `vite build --ssr src/entry-server.jsx` builds a server copy of the app into `dist-ssr/`.
3. `scripts/prerender.mjs` renders every route to static HTML (`dist/index.html`,
   `dist/projects/<slug>.html`, `dist/404.html`), with per-page title, description, canonical URL,
   Open Graph tags, JSON-LD and font preloads, then deletes `dist-ssr/`.

The browser hydrates the prerendered HTML (`src/main.jsx`). There is no client-side router: each
page is its own HTML file, and Vercel's `cleanUrls` serves `/projects/<slug>` from
`projects/<slug>.html`.

## Project structure

```
index.html                 page template (<!--head--> and <!--app--> are filled by the prerender)
scripts/prerender.mjs      static rendering of every route
src/
  data/site.jsx            profile, experience, skills, education, leadership
  data/projects.js         flagship case studies and coursework projects
  meta.js                  routes and per-page meta tags / JSON-LD
  App.jsx                  picks the page for a path
  pages/                   Home, CaseStudy, NotFound
  components/              sections, Navbar, ThemeToggle
  components/charts/       StageBars (retrieval metrics), BarCompare (before/after timings)
  index.css                design tokens (light and dark), base styles
public/                    resume.pdf, photo, og.png, favicon, robots.txt, sitemap.xml
```

## Editing content

All text and numbers live in `src/data/`. Every figure should come from `master-facts.md`,
the resume, or the project's own code and results. To add a case study, add an
entry to `flagship` in `src/data/projects.js` (it is picked up by the home page, the routes and the
sitemap's source list; update `public/sitemap.xml` by hand).

## Tech stack

React 19, Vite, CSS modules, self-hosted IBM Plex Sans (variable, with a width axis). Deployed on
Vercel.

## Author

Arvinder Mundra · [LinkedIn](https://www.linkedin.com/in/arvinder-mundraa) · [GitHub](https://github.com/arvindermundraa)
