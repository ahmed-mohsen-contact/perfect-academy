import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../src/config/site.js'
import { parseFrontmatter } from '../src/lib/frontmatter.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const postsDir = path.join(root, 'src', 'content', 'posts')
const baseUrl = site.domain.replace(/\/$/, '')

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

async function readPosts() {
  const files = (await fs.readdir(postsDir)).filter((file) => file.endsWith('.md'))
  const posts = await Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(postsDir, file), 'utf8')
      const { data } = parseFrontmatter(raw)
      return {
        slug: data.slug || file.replace(/\.md$/, ''),
        date: data.date || '',
        title: data.title || '',
      }
    }),
  )
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

async function main() {
  await fs.access(distDir)

  const posts = await readPosts()
  const today = new Date().toISOString().slice(0, 10)
  const latestPostDate = posts[0]?.date || today

  const urls = [
    { loc: '/', lastmod: latestPostDate, changefreq: 'weekly', priority: '1.0' },
    { loc: '/blog', lastmod: latestPostDate, changefreq: 'weekly', priority: '0.8' },
    ...posts.map((post) => ({
      loc: `/blog/${post.slug}`,
      lastmod: post.date || today,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ]

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (url) =>
        `  <url>\n    <loc>${xmlEscape(`${baseUrl}${url.loc}`)}</loc>\n    <lastmod>${xmlEscape(url.lastmod)}</lastmod>\n    <changefreq>${url.changefreq}</changefreq>\n    <priority>${url.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')

  const robots = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /404',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n')

  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')
  await fs.writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8')

  // حذف مخلفات البناء التي لا تحتاجها الاستضافة.
  // ملاحظة: ملف static-loader-data-manifest مطلوب للتنقل بين الصفحات، لا تحذفه.
  await fs.rm(path.join(distDir, '.vite'), { recursive: true, force: true })

  console.log(`✓ sitemap.xml (${urls.length} URLs) لنطاق ${baseUrl}`)
  console.log('✓ robots.txt')
}

main().catch((error) => {
  console.error('فشل إنشاء ملفات SEO الثابتة:', error)
  process.exitCode = 1
})
