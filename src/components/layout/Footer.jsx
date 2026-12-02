import { Link } from 'react-router-dom'
import {
  AtSign,
  Camera,
  Ghost,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
} from 'lucide-react'
import site from '../../config/site'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { PatternIslamic } from '../ui/PatternIslamic'

const socialItems = [
  { key: 'instagram', label: 'إنستغرام', Icon: Camera },
  { key: 'x', label: 'منصة إكس', Icon: AtSign },
  { key: 'tiktok', label: 'تيك توك', Icon: Music2 },
  { key: 'snapchat', label: 'سناب شات', Icon: Ghost },
].filter((item) => Boolean(site.social[item.key]))

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-cream">
      <PatternIslamic className="pointer-events-none absolute inset-0 h-full w-full text-cream/[0.035]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 end-0 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.16),transparent)]"
      />

      <Container className="relative">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1.15fr] lg:py-16">
          <div>
            <Link to="/" aria-label="أكاديمية بيرفكت — الصفحة الرئيسية" className="inline-block">
              <Logo onDark />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-loose text-cream/60">
              متابعة وتأسيس لجميع المواد، لجميع المراحل والمناهج، مع معلمين ومعلمات في جميع أنحاء
              المملكة، وبرامج دعم مساند.
            </p>

            {socialItems.length ? (
              <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="حسابات التواصل الاجتماعي">
                {socialItems.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={site.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} — يفتح في نافذة جديدة`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition hover:border-gold/60 hover:text-gold-200"
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div>
            <h2 className="text-sm font-bold text-cream">روابط سريعة</h2>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-cream/60 transition hover:text-gold-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-cream">خدماتنا</h2>
            <ul className="mt-5 space-y-3">
              {site.footerServiceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-cream/60 transition hover:text-gold-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-cream">تواصل معنا</h2>
            <address className="mt-5 space-y-4 not-italic">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-cream/65 transition hover:text-gold-200"
              >
                <MessageCircle className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-300" aria-hidden="true" />
                <span>
                  واتساب
                  <span className="mt-0.5 block text-xs text-cream/60" dir="ltr">
                    {site.whatsapp.display}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3 text-sm text-cream/65 transition hover:text-gold-200"
              >
                <Mail className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-300" aria-hidden="true" />
                <span dir="ltr">{site.email}</span>
              </a>

              <p className="flex items-start gap-3 text-sm text-cream/65">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-300" aria-hidden="true" />
                <span>{site.country} — جميع المناطق</span>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 py-6 text-center text-xs text-cream/60 sm:flex-row sm:text-start">
          <p>
            © {year} {site.name}. جميع الحقوق محفوظة.
          </p>
          <p>متابعة وتأسيس جميع المواد · معلمون ومعلمات · جميع أنحاء المملكة</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
