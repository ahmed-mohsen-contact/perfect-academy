import { ClipboardList, MessageCircle, UserCheck, ArrowLeft } from 'lucide-react'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

const steps = [
  {
    title: 'تواصل معنا عبر واتساب',
    description: 'أرسل استفسارك، وسنرد عليك للتعرف على احتياج الطالب ومرحلته الدراسية.',
    Icon: MessageCircle,
  },
  {
    title: 'تحديد احتياج الطالب',
    description: 'نناقش المادة والمنهج والمستوى الحالي، ونجيب على أسئلتك قبل البدء.',
    Icon: ClipboardList,
  },
  {
    title: 'بدء التنسيق مع المعلم المناسب',
    description: 'نرشّح المعلم أو المعلمة الأنسب، وننسّق خطة المتابعة مع ولي الأمر.',
    Icon: UserCheck,
  },
]

export function HowToRegister() {
  return (
    <Section id="how-to-register" tone="cream" pattern>
      <SectionHeading
        align="center"
        eyebrow="كيف تبدأ"
        title={
          <>
            ثلاث خطوات <span className="text-gold-700">تبدأ بها الرحلة</span>
          </>
        }
        description="لا تحتاج إلى إجراءات معقدة. استفسار بسيط يكفي لنفهم ما يحتاجه الطالب ونساعدك في اختيار الخطوة التالية."
      />

      <div className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute inset-x-28 top-24 hidden border-t border-dashed border-gold/40 md:block"
        />

        <ol className="relative grid gap-5 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.08} className="h-full">
              <div className="flex h-full flex-col items-center rounded-3xl border border-navy/[0.08] bg-white p-7 text-center shadow-card sm:p-8">
                <div className="flex items-center justify-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-sm font-extrabold tabular-nums text-gold-800">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px w-6 bg-gold/30" aria-hidden="true" />
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold-200">
                    <step.Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-navy">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-loose text-navy/65">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-10 flex justify-center">
        <Button
          href={buildWhatsAppUrl()}
          size="lg"
          icon={<ArrowLeft className="h-4 w-4" />}
          iconPosition="end"
        >
          ابدأ الخطوة الأولى
        </Button>
      </div>
    </Section>
  )
}

export default HowToRegister
