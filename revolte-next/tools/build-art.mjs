// Builds one version (or all) into art/<vN>/: index.html (full page for Pages),
// page.html (body-only for the Artifact skeleton), plus img/ and logos/ copies.
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
const here = path.dirname(new URL(import.meta.url).pathname)
const root = path.resolve(here, '..')
const list = process.argv.slice(2).length ? process.argv.slice(2) : ['v1', 'v2', 'v3', 'v4', 'v5']
for (const vn of list) {
  execSync('npx vite build --config vite.art.config.js --logLevel warn', { cwd: root, stdio: 'inherit', env: { ...process.env, VN: vn } })
  const out = path.join(root, 'art', vn)
  fs.renameSync(path.join(out, `${vn}.html`), path.join(out, 'index.html'))
  for (const d of ['img', 'logos', 'fonts']) fs.cpSync(path.join(root, 'public', d), path.join(out, d), { recursive: true })
  const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8')
  const head = (html.match(/<head>([\s\S]*?)<\/head>/) || [, ''])[1]
    .replace(/<meta charset[^>]*>/i, '').replace(/<meta name="viewport"[^>]*>/i, '')
  const body = (html.match(/<body[^>]*>([\s\S]*?)<\/body>/) || [, ''])[1]
  fs.writeFileSync(path.join(out, 'page.html'), head.trim() + '\n' + body.trim() + '\n')
  console.log(vn, 'ok', Math.round(fs.statSync(path.join(out, 'index.html')).size / 1024) + 'KB')
}
