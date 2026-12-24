// Renders every known route to static HTML after `vite build`, so crawlers and link
// previews get real content and per-page meta tags. The client then hydrates.
import { readFile, writeFile, mkdir, rm, readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const template = await readFile(join(dist, 'index.html'), 'utf8')
const { render, routes } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

// Preload the Latin font files used above the fold, so the hero doesn't shift when they swap in.
const assets = await readdir(join(dist, 'assets'))
const critical = [/^ibm-plex-sans-latin-wdth-normal-.*\.woff2$/]
const fontPreloads = critical
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function headTags(meta) {
  const tags = [
    ...fontPreloads,
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="Arvinder Mundra" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Arvinder Mundra, Software Engineer, backend systems and AI" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  if (meta.url) {
    tags.push(`<link rel="canonical" href="${meta.url}" />`, `<meta property="og:url" content="${meta.url}" />`)
  } else {
    tags.push(`<meta name="robots" content="noindex" />`)
  }
  if (meta.jsonLd) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

for (const { path, file } of [...routes, { path: '/404', file: '404.html' }]) {
  const { html, meta } = render(path)
  const page = template.replace('<!--head-->', headTags(meta)).replace('<!--app-->', html)
  const out = join(dist, file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, page)
  console.log(`prerendered ${path} -> dist/${file}`)
}

await rm(ssrDir, { recursive: true, force: true })
