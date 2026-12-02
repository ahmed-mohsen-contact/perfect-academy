import { ArrowLeft, Globe2, GraduationCap, Landmark, School } from 'lucide-react'
import { buildWhatsAppUrl, stageMessage } from '../../lib/whatsapp'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'

const stages = [
  {
    title: 'حكومي',
    tag: 'مناهج وزارة التعليم',
    description:
      'دعم كامل لمناهج وزارة التعليم، مادةً بمادة، مع مراجعة منظمة واستعداد للاختبارات.',
    Icon: Landmark,
  },
  {
    title: 'أهلي',
    tag: 'مدارس أهلية',
    description:
      'متابعة دروس المدارس الأهلية وواجباتها بما يتوافق مع توزيع المنهج وطريقة المدرسة.',
    Icon: School,
  },
  {
    title: 'إنترناشيونال',
    tag: 'مناهج دولية',
    description:
      'دعم المواد والمناهج الدولية بالعربية أو الإنجليزية حسب لغة الدراسة في مدرسة الطالب.',
    Icon: Globe2,
  },
  {
    title: 'جامعي',
    tag: 'مرحلة جامعية',
    description:
      'مساعدة طلاب الجامعات في المواد الأساسية والمشاريع والاستعداد للاختبارات.',
    Icon: GraduationCap,
  },
]

export function Stages() {
  return (
    <Section id="stages" tone="white">
      <SectionHeading
        eyebrow="المراحل والمناهج"
        title={
          <>
            نواكب المنهج الذي <span className="text-gold-700">يدرسه طفلك</span>
          </>
        }
        description="لكل مرحلة متطلباتها، ولكل منهج تفاصيله. نبدأ من الكتاب والمنهج الذي بين يدي الطالب، لا من قالب جاهز."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, index) => (
          <Reveal key={stage.title} delay={index * 0.06} className="h-full">
            <Card hover className="group flex h-full flex-col p-6 md:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-cream-100 text-gold-700 transition-colors duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-gold-200">
                  <stage.Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="text-xs font-bold tabular-nums text-gold-700/90">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-navy">{stage.title}</h3>
              <p className="mt-1 text-xs font-bold text-gold-700">{stage.tag}</p>
              <p className="mt-3 text-sm leading-loose text-navy/65">{stage.description}</p>

              <a
                href={buildWhatsAppUrl(stageMessage(stage.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-bold text-gold-800 transition hover:text-gold-900"
              >
                استفسر عن هذه المرحلة
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              </a>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default Stages
