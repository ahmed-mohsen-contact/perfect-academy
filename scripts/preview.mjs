/**
 * خادم معاينة محلي لنسخة dist الثابتة.
 * يحاكي سلوك .htaccess: روابط نظيفة، صفحة 404، وترويسات التخزين المؤقت.
 *
 * الاستخدام: npm run preview
 * المنفذ: 4173 افتراضيًا، ويمكن تغييره عبر PORT.
 */
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const port = Number(process.env.PORT) || 4173

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
}

async function stat(file) {
  try {
    return await fs.stat(file)
  } catch {
    return null
  }
}

async function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0])
  const normalized = path
    .normalize(cleanPath)
    .replace(/^([/\\])+/, '')
    .replace(/^(\.\.[/\\])+/, '')

  const candidate = path.join(root, normalized)
  if (!candidate.startsWith(root)) return { file: null }

  const info = await stat(candidate)
  if (info && info.isFile()) return { file: candidate }

  const htmlCandidate = `${candidate}.html`
  const htmlInfo = await stat(htmlCandidate)
  if (htmlInfo && htmlInfo.isFile()) return { file: htmlCandidate }

  if (normalized === '' || (info && info.isDirectory())) {
    const indexFile = path.join(candidate, 'index.html')
    const indexInfo = await stat(indexFile)
    if (indexInfo && indexInfo.isFile()) return { file: indexFile }
    if (normalized === '') {
      const rootIndex = path.join(root, 'index.html')
      const rootInfo = await stat(rootIndex)
      if (rootInfo && rootInfo.isFile()) return { file: rootIndex }
    }
  }

  return { file: null }
}

const server = http.createServer(async (req, res) => {
  try {
    const { file } = await resolveFile(req.url || '/')

    if (!file) {
      const notFound = path.join(root, '404.html')
      const body = await fs.readFile(notFound).catch(() => 'Page not found')
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(body)
      return
    }

    const body = await fs.readFile(file)
    const ext = path.extname(file).toLowerCase()
    const isAsset = file.includes(`${path.sep}assets${path.sep}`)

    res.writeHead(200, {
      'Content-Type': types[ext] || 'application/octet-stream',
      'Cache-Control': isAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
    })
    res.end(body)
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal server error')
    console.error(error)
  }
})

server.listen(port, () => {
  console.log(`معاينة dist على http://localhost:${port}`)
})
