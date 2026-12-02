import {
  ArrowLeft,
  Layers3,
  MapPin,
  MessageCircle,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import site from '../../config/site'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { PatternIslamic } from '../ui/PatternIslamic'
import { GoldUnderline } from '../ui/GoldUnderline'

const trustChips = [
  { label: 'جميع المراحل', Icon: Layers3 },
  { label: 'معلمون ومعلمات', Icon: UsersRound },
  { label: 'في جميع أنحاء المملكة', Icon: MapPin },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <PatternIslamic className="absolute inset-x-0 top-0 h-[640px] w-full text-navy/[0.05]" />
        <div className="absolute -top-52 start-1/3 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.18),transparent)]" />
        <div className="absolute -bottom-28 start-[-7rem] h-80 w-80 rounded-full border border-gold/20" />
        <div className="absolute -bottom-12 start-16 h-48 w-48 rounded-full border border-gold/15" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-50 px-4 py-2 text-[13px] font-bold text-gold-800">
              <Sparkles className="h-4 w-4 text-gold-600" aria-hidden="true" />
              متابعة وتأسيس · جميع المراحل والمناهج
            </span>

            <h1 className="mt-6 text-[2.55rem] font-extrabold leading-[1.15] text-navy sm:text-[3.4rem] lg:text-[4.15rem]">
              <span className="block">
                أكاديمية <span className="text-gold-700">بيرفكت</span>
              </span>{' '}
              <span className="mt-4 block text-[1.4rem] font-bold leading-[1.5] text-navy/90 sm:text-[1.8rem] lg:text-[2.3rem]">
                متابعة وتأسيس{' '}
                <span className="relative inline-block whitespace-nowrap">
                  جميع المواد
                  <GoldUnderline className="absolute -bottom-2 start-0 h-2.5 w-full text-gold" />
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-loose text-navy/65 sm:text-base lg:text-[17px]">
              نرافق طفلك من بناء الأساس إلى الاستعداد للاختبارات، بخطة تناسب مرحلته ومنهجه،
              ومعلمين ومعلمات يغطون جميع المواد في مختلف مناطق المملكة.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={buildWhatsAppUrl()}
                size="lg"
                icon={<MessageCircle className="h-5 w-5" />}
              >
                تواصل واتساب
              </Button>
              <Button
                to="/#services"
                variant="secondary"
                size="lg"
                icon={<ArrowLeft className="h-4 w-4" />}
                iconPosition="end"
              >
                اعرف خدماتنا
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="مزايا الخدمة">
              {trustChips.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/70 px-3.5 py-2 text-[13px] font-medium text-navy/75"
                >
                  <Icon className="h-4 w-4 text-gold-700" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[420px] pb-6 lg:max-w-[470px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.5rem] border border-gold/25 sm:-inset-4"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -start-6 h-40 w-40 rounded-full bg-gold/15 blur-3xl"
            />

            <span className="absolute -top-3 end-5 z-10 rotate-2 rounded-full border border-gold/50 bg-cream px-3.5 py-1.5 text-[11px] font-bold text-gold-800 shadow-card">
              أكاديمية سعودية
            </span>

            <ImagePlaceholder
              imageKey="hero"
              priority
              rounded="rounded-[2rem]"
              className="shadow-soft ring-1 ring-navy/10"
            />

            <div className="absolute -bottom-1 start-3 flex items-center gap-3 rounded-2xl border border-navy/10 bg-cream-50/95 px-4 py-3 shadow-soft backdrop-blur sm:start-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-700">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] font-extrabold text-navy">خطة تناسب كل طالب</p>
                <p className="mt-0.5 text-[11px] text-navy/65">تأسيس · متابعة · مراجعة</p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-12 flex items-center gap-3 text-xs font-medium text-navy/65 lg:mt-16">
          <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
          {site.tagline} · {site.country}
        </p>
      </Container>
    </section>
  )
}

export default Hero
