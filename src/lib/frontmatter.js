/**
 * محلل بسيط للـ frontmatter بصيغة YAML المحدودة المستخدمة في المقالات.
 * يعمل في المتصفح وفي Node (سكربت sitemap) دون أي اعتماديات.
 */
export function parseFrontmatter(raw) {
  const normalized = String(raw)
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')

  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: normalized }

  const data = {}
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const separator = trimmed.indexOf(':')
    if (separator === -1) continue

    const key = trimmed.slice(0, separator).trim()
    let value = trimmed.slice(separator + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    data[key] = value
  }

  return { data, content: match[2] }
}
