import {
  ArrowLeft,
  BookOpenCheck,
  CalendarCheck2,
  ClipboardCheck,
  PenLine,
  Sprout,
  Target,
} from 'lucide-react'
import { buildWhatsAppUrl, serviceMessage } from '../../lib/whatsapp'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { cn } from '../../lib/cn'

const services = [
  {
    title: 'متابعة دراسية',
    description:
      'متابعة دورية للدروس والواجبات، وتعزيز العادات الدراسية، وملاحظات واضحة لولي الأمر.',
    Icon: BookOpenCheck,
  },
  {
    title: 'تأسيس',
    description:
      'بناء الأساس في القراءة والكتابة والحساب والمواد الأساسية بحسب مستوى الطالب.',
    Icon: Sprout,
  },
  {
    title: 'مراجعة قبل الاختبارات',
    description:
      'مراجعة منظمة للمقرر، وتدريب على أنماط الأسئلة، وتنظيم وقت المراجعة.',
    Icon: ClipboardCheck,
  },
  {
    title: 'تقوية في مادة محددة',
    description:
      'دعم مركّز في المادة التي يحتاجها الطالب، بشرح يعيد بناء الفهم خطوة بخطوة.',
    Icon: Target,
  },
  {
    title: 'دعم الواجبات',
    description:
      'مساعدة الطالب على إنجاز واجباته بفهم واستقلالية، دون الاعتماد على الحل الجاهز.',
    Icon: PenLine,
  },
  {
    title: 'مهارات الدراسة',
    description:
      'تنظيم الوقت، وتلخيص المحتوى، وبناء طريقة دراسة تناسب أسلوب الطالب.',
    Icon: CalendarCheck2,
  },
]

export function Services() {
  return (
    <Section id="services" tone="cream" pattern>
      <SectionHeading
        eyebrow="خدماتنا"
        title={
          <>
            خدمات تعليمية تبدأ من <span className="text-gold-700">احتياج الطالب</span>
          </>
        }
        description="من المتابعة الأسبوعية إلى التأسيس والمراجعة، اختَر ما يناسب المرحلة الحالية، ونحن نساعدك في ترتيب الأولويات."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const featured = index === 0

          return (
            <Reveal key={service.title} delay={index * 0.05} className="h-full">
              <article
                className={cn(
                  'group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 md:p-7',
                  featured
                    ? 'border-navy bg-navy text-cream shadow-soft'
                    : 'border-navy/[0.08] bg-white shadow-card hover:border-gold/40 hover:shadow-soft',
                )}
              >
                {featured ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full border border-gold/20 bg-gold/[0.07]"
                  />
                ) : null}

                <div className="relative flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors duration-300',
                      featured
                        ? 'border-gold/30 bg-gold/15 text-gold-200'
                        : 'border-gold/20 bg-cream-100 text-gold-700 group-hover:border-navy group-hover:bg-navy group-hover:text-gold-200',
                    )}
                  >
                    <service.Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      'text-xs font-bold tabular-nums',
                      featured ? 'text-cream/60' : 'text-gold-700',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3
                  className={cn(
                    'relative mt-5 text-lg font-extrabold',
                    featured ? 'text-cream' : 'text-navy',
                  )}
                >
                  {service.title}
                </h3>
                <p
                  className={cn(
                    'relative mt-2.5 text-sm leading-loose',
                    featured ? 'text-cream/65' : 'text-navy/65',
                  )}
                >
                  {service.description}
                </p>

                <a
                  href={buildWhatsAppUrl(serviceMessage(service.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'relative mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-bold transition',
                    featured
                      ? 'text-gold-200 hover:text-gold-100'
                      : 'text-gold-800 hover:text-gold-900',
                  )}
                >
                  اطلب هذه الخدمة
                  <ArrowLeft
                    className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </article>
            </Reveal>
          )
        })}
      </div>

      <p className="mt-8 flex items-start gap-2.5 text-sm leading-relaxed text-navy/65">
        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
        جميع الخدمات متاحة لجميع المواد والمراحل، ويُحدَّد شكل الدعم بعد التعرف على احتياج الطالب.
      </p>
    </Section>
  )
}

export default Services
