import { parseFrontmatter } from './frontmatter'

const modules = import.meta.glob('../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

export function formatArabicDate(date) {
  if (!date) return ''
  const [year, month, day] = String(date).split('-').map(Number)
  if (!year || !month || !day) return String(date)
  return `${day} ${ARABIC_MONTHS[month - 1]} ${year}`
}

function countWords(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`~\-[\]()!]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean).length
}

function readingMinutes(markdown) {
  // متوسط قراءة هادئ للنص العربي.
  return Math.max(1, Math.ceil(countWords(markdown) / 180))
}

function normalizePost(path, raw) {
  const { data, content } = parseFrontmatter(raw)
  const fromFile = path.split('/').pop().replace(/\.md$/, '')
  const slug = (data.slug || fromFile).trim()

  return {
    ...data,
    slug,
    title: data.title || '',
    description: data.description || '',
    date: data.date || '',
    category: data.category || 'مقالات تعليمية',
    cover: data.cover || '',
    coverNote: data.coverNote || '',
    readingMinutes: readingMinutes(content),
    content,
    url: `/blog/${slug}`,
  }
}

export const posts = Object.entries(modules)
  .map(([path, raw]) => normalizePost(path, raw))
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) ?? null
}

export function getRelatedPosts(current, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => {
      const aSame = a.category === current.category ? 1 : 0
      const bSame = b.category === current.category ? 1 : 0
      if (aSame !== bSame) return bSame - aSame
      return a.date < b.date ? 1 : -1
    })
    .slice(0, limit)
}
