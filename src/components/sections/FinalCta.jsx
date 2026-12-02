import { ArrowLeft, Mail, MapPin, MessageCircle } from 'lucide-react'
import site from '../../config/site'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { Section } from '../ui/Section'
import { Button } from '../ui/Button'
import { PatternIslamic } from '../ui/PatternIslamic'

export function FinalCta() {
  return (
    <Section id="contact" tone="white" className="pb-20 pt-4 md:pb-24 md:pt-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-cream shadow-soft sm:px-10 md:rounded-[2.5rem] md:px-14 md:py-16">
        <PatternIslamic className="pointer-events-none absolute inset-0 h-full w-full text-cream/[0.06]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.3),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -start-20 h-72 w-72 rounded-full border border-gold/15"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-[12px] font-bold text-gold-200">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-300" />
              الخطوة الأولى
            </span>
            <h2 className="mt-5 text-[1.8rem] font-extrabold leading-[1.35] text-cream sm:text-[2.2rem] md:text-[2.6rem]">
              لنبدأ من احتياج طفلك
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-loose text-cream/65 sm:text-base">
              أخبرنا بالمرحلة والمنهج والمادة، وسنساعدك في تحديد نوع الدعم والخطوة التالية، مع
              إجابة واضحة على أسئلتك قبل البدء.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] font-medium text-cream/60">
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-300" aria-hidden="true" />
                {site.country}
              </li>
              <li className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
                واتساب مباشر
              </li>
              <li className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-300" aria-hidden="true" />
                بريد إلكتروني
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-cream/10 bg-white/[0.055] p-5 backdrop-blur-sm sm:p-6">
            <p className="text-sm font-bold text-cream">تواصل معنا مباشرة</p>
            <div className="mt-4 flex flex-col gap-3">
              <Button
                href={buildWhatsAppUrl()}
                size="lg"
                className="w-full"
                icon={<MessageCircle className="h-5 w-5" />}
              >
                تواصل واتساب
              </Button>
              <Button
                href={`mailto:${site.email}`}
                variant="outlineLight"
                size="lg"
                className="w-full"
                icon={<Mail className="h-5 w-5" />}
              >
                راسلنا بالبريد
              </Button>
            </div>

            <div className="mt-5 space-y-2 border-t border-cream/10 pt-4 text-xs text-cream/60">
              <p className="flex items-center justify-between gap-3">
                <span>واتساب</span>
                <span dir="ltr" className="font-medium text-cream/70">
                  {site.whatsapp.display}
                </span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span>البريد</span>
                <span dir="ltr" className="font-medium text-cream/70">
                  {site.email}
                </span>
              </p>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-[11px] text-cream/60">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              نوضح الخطوات وننسّق معك قبل بدء المتابعة.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default FinalCta
