// node build.mjs            writes the deployable site into ./site
// node build.mjs --inline D also writes self-contained preview files into folder D
import { build } from 'esbuild'
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { page } from './src/template.mjs'
import { T } from './src/content.mjs'

const min = async (entry, opts = {}) => (await build({ entryPoints: [entry], bundle: true, minify: true, write: false, target: ['es2020', 'safari15'], external: ['assets/*'], ...opts })).outputFiles[0].text.trim()
const js = await min('src/app.js', { format: 'iife' })
const css = await min('src/styles.css')
const version = createHash('sha1').update(js + css).digest('hex').slice(0, 8)

await writeFile('site/app.js', js)
await writeFile('site/styles.css', css)
for (const lang of ['ar', 'en']) await writeFile(`site/${T[lang].file}`, page(lang, { version }))

const i = process.argv.indexOf('--inline')
if (i > 0) {
  const out = process.argv[i + 1], type = { webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2', mp4: 'video/mp4', jpg: 'image/jpeg' }
  await mkdir(out, { recursive: true })
  const files = {}
  for (const dir of ['img', 'video', 'fonts']) for (const f of await readdir(`site/assets/${dir}`)) files[`assets/${dir}/${f}`] = `data:${type[f.split('.').pop()]};base64,${(await readFile(`site/assets/${dir}/${f}`)).toString('base64')}`
  // Each asset is embedded once and shared by both languages through window.ASSETS.
  const used = (s) => s.replace(/assets\/(?:fonts|img)\/[\w.-]+/g, (m) => files[m] || m)
  let html = page('ar', { css: used(css), js }).replace(/<link rel="(preload|icon)"[^>]*>/g, '').replace(/<meta property="og:image"[^>]*>/, '')
  html = html.replace(/(src|srcset)="(assets\/[^"]+)"/g, 'data-$1="$2"')
  const map = Object.fromEntries(Object.entries(files).filter(([k]) => !k.includes('fonts') && !k.includes('share')))
  html = html.replace('<body>', () => `<body><script>window.ASSETS=${JSON.stringify(map)}</script>`)
  await writeFile(`${out}/max-preview.html`, html)
}
console.log('built', version)
