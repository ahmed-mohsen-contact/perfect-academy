import { ArrowLeft, Brain, HeartHandshake, MessageCircle, ShieldCheck } from 'lucide-react'
import { buildWhatsAppUrl, supportMessage } from '../../lib/whatsapp'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

const programs = [
  {
    title: 'صعوبات التعلم',
    tag: 'دعم تعليمي فردي',
    description:
      'دعم يراعي أسلوب تعلّم الطالب، ويُبنى بالتعاون مع الأسرة والمدرسة ضمن أهداف واضحة وخطوات متابعة.',
    Icon: Brain,
  },
  {
    title: 'التخاطب',
    tag: 'دعم مساند للتواصل',
    description:
      'دعم مساند في مهارات التواصل واللغة، يقدّمه مختصون، مع متابعة منظمة وتنسيق مستمر مع الأسرة.',
    Icon: MessageCircle,
  },
  {
    title: 'التوحد',
    tag: 'بيئة تعليمية مراعية',
    description:
      'برامج تعليمية منظمة تراعي احتياجات الطالب وروتينه، وتُبنى بالتعاون مع الأسرة والمختصين.',
    Icon: HeartHandshake,
  },
]

export function SpecialSupport() {
  return (
    <Section id="support" tone="navy" pattern className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.18),transparent)]"
      />

      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div>
          <SectionHeading
            tone="dark"
            eyebrow="برامج الدعم الخاص"
            title={
              <>
                دعم مساند يراعي <span className="text-gold-300">الفروق الفردية</span>
              </>
            }
            description="لكل طالب طريقته في التعلم. نقدّم برامج مساندة بأهداف تعليمية واضحة، وبالتعاون مع الأسرة والمدرسة، وبما يحفظ كرامة الطالب وخصوصيته."
          />

          <div className="mt-8 flex gap-3.5 rounded-2xl border border-gold/25 bg-white/[0.055] p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
            <p className="text-[13px] leading-loose text-cream/65">
              <strong className="font-bold text-cream">تنبيه مهم:</strong> هذه البرامج خدمات
              مساندة تعليمية، ولا تُغني عن التقييم أو التشخيص أو الخطة المتخصصة من الاختصاصيين
              والجهات المؤهلة. المعلومات الواردة هنا تعريفية عامة.
            </p>
          </div>

          <Button
            href={buildWhatsAppUrl(supportMessage('برامج الدعم الخاص'))}
            variant="outlineLight"
            size="lg"
            className="mt-6"
            icon={<MessageCircle className="h-5 w-5" />}
          >
            استفسر بخصوصية
          </Button>
        </div>

        <div className="grid gap-4 self-center">
          {programs.map((program, index) => (
            <Reveal key={program.title} delay={index * 0.08}>
              <article className="group flex flex-col gap-4 rounded-2xl border border-cream/10 bg-white/[0.055] p-5 transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.08] sm:flex-row sm:items-start sm:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold-200">
                  <program.Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </span>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-extrabold text-cream">{program.title}</h3>
                    <span className="rounded-full border border-cream/15 px-2.5 py-0.5 text-[10px] font-bold text-cream/60">
                      {program.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-loose text-cream/60">{program.description}</p>
                  <a
                    href={buildWhatsAppUrl(supportMessage(program.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-gold-200 transition hover:text-gold-100"
                  >
                    استفسر عن البرنامج
                    <ArrowLeft
                      className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default SpecialSupport
