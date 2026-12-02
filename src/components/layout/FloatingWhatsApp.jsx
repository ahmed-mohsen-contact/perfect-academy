import { MessageCircle } from 'lucide-react'
import site from '../../config/site'
import { buildWhatsAppUrl } from '../../lib/whatsapp'

export function FloatingWhatsApp() {
  return (
    <aside aria-label="تواصل سريع عبر واتساب">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="group fixed end-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-navy shadow-[0_18px_40px_-12px_rgba(7,21,40,0.55)] ring-4 ring-cream/90 transition-transform duration-200 hover:scale-105 motion-safe:animate-soft-pulse"
        style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        <MessageCircle className="h-7 w-7" strokeWidth={2.1} aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-full mb-3 hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-cream opacity-0 shadow-card transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
          تواصل واتساب
        </span>
        <span className="sr-only">واتساب {site.whatsapp.display} — يفتح في نافذة جديدة</span>
      </a>
    </aside>
  )
}

export default FloatingWhatsApp
