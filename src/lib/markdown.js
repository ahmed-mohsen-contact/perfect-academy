import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: false })

/**
 * تحويل محتوى المقال من Markdown إلى HTML.
 * مفصول عن lib/posts حتى يبقى محمّلًا في صفحات المقالات فقط.
 */
export function renderMarkdown(markdown) {
  return marked.parse(markdown)
}
