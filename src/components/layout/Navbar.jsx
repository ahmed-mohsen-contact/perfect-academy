import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowLeft, Mail, Menu, MessageCircle, X } from 'lucide-react'
import site from '../../config/site'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'

function isLinkActive(item, pathname) {
  if (item.href === '/') return pathname === '/'
  if (item.href.startsWith('/#')) return false
  return pathname === item.href || pathname.startsWith(`${item.href}/`)
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll('a[href], button:not([disabled])'),
        ).filter((element) => element.offsetParent !== null)

        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 60)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
      triggerRef.current?.focus()
    }
  }, [open])

  const handleAnchorClick = (event, href) => {
    setOpen(false)
    if (!href.startsWith('/#')) return

    const id = href.slice(2)
    if (location.pathname !== '/') return

    event.preventDefault()
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', href)
    }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-navy/10 bg-cream/90 shadow-[0_12px_30px_-24px_rgba(11,31,58,0.45)] backdrop-blur-xl'
          : 'bg-cream/75 backdrop-blur-md',
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="أكاديمية بيرفكت — الصفحة الرئيسية"
          className="shrink-0 rounded-2xl"
        >
          <Logo />
        </Link>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {site.nav.map((item) => {
              const active = isLinkActive(item, location.pathname)
              return (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    onClick={(event) => handleAnchorClick(event, item.href)}
                    className={cn(
                      'group relative inline-block py-2 text-[15px] transition-colors',
                      active ? 'font-bold text-navy' : 'font-medium text-navy/70 hover:text-navy',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 rounded-full bg-gold transition-all duration-300',
                        active ? 'w-5' : 'w-0 group-hover:w-5',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={buildWhatsAppUrl()}
            size="md"
            className="hidden sm:inline-flex"
            icon={<MessageCircle className="h-[18px] w-[18px]" />}
          >
            تواصل واتساب
          </Button>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="فتح قائمة التنقل"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white/70 text-navy transition hover:border-navy/30 hover:bg-white lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <m.div
            key="mobile-menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              aria-label="إغلاق القائمة"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-navy/55 backdrop-blur-sm"
            />

            <m.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="قائمة التنقل"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 start-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-navy/30"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="التنقل في الجوال" className="mt-8">
                <ul className="divide-y divide-navy/10 border-y border-navy/10">
                  {site.nav.map((item, index) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        onClick={(event) => handleAnchorClick(event, item.href)}
                        className="flex items-center justify-between gap-4 py-4 text-base font-bold text-navy transition hover:text-gold-800"
                      >
                        <span>{item.label}</span>
                        <span className="flex items-center gap-3">
                          <span className="text-xs font-medium text-navy/65">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <ArrowLeft className="h-4 w-4 text-gold-600" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-8">
                <Button
                  href={buildWhatsAppUrl()}
                  className="w-full"
                  icon={<MessageCircle className="h-5 w-5" />}
                >
                  تواصل واتساب
                </Button>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-navy/70 transition hover:text-navy"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span dir="ltr">{site.email}</span>
                </a>
                <p className="mt-4 text-center text-xs text-navy/65">
                  {site.country} · جميع المراحل الدراسية
                </p>
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
