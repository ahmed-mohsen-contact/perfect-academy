import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home as HomeIcon, MessageCircle } from 'lucide-react'
import { Seo } from '../components/ui/Seo'
import { Container } from '../components/ui/Container'
import { PatternIslamic } from '../components/ui/PatternIslamic'
import { Button } from '../components/ui/Button'
import { buildWhatsAppUrl } from '../lib/whatsapp'

export function NotFound() {
  return (
    <>
      <Seo
        path="/404"
        title="الصفحة غير موجودة"
        description="لم نتمكن من العثور على الصفحة المطلوبة في أكاديمية بيرفكت."
        noindex
      />

      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <PatternIslamic className="pointer-events-none absolute inset-0 h-full w-full text-navy/[0.045]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 start-1/3 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.2),transparent)]"
        />

        <Container className="relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-white text-gold-700 shadow-card">
              <Compass className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="mt-6 text-sm font-bold text-gold-700">404</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-snug text-navy sm:text-4xl">
              لم نجد الصفحة التي تبحث عنها
            </h1>
            <p className="mt-4 text-[15px] leading-loose text-navy/65">
              ربما تغيّر الرابط أو أن الصفحة لم تعد متاحة. يمكنك العودة إلى الرئيسية أو تصفّح
              المقالات، وإن احتجت مساعدة فتواصل معنا مباشرة.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/" icon={<HomeIcon className="h-4 w-4" />}>
                العودة إلى الرئيسية
              </Button>
              <Button
                to="/blog"
                variant="secondary"
                icon={<ArrowLeft className="h-4 w-4" />}
                iconPosition="end"
              >
                تصفّح المدونة
              </Button>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-800 transition hover:text-gold-900"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              تواصل معنا عبر واتساب
              <span className="sr-only"> (يفتح في نافذة جديدة)</span>
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}

export default NotFound
