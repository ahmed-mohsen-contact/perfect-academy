import {
  BookOpen,
  Compass,
  GraduationCap,
  HeartHandshake,
  MapPin,
  UserCheck,
} from 'lucide-react'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { Reveal } from '../ui/Reveal'

const reasons = [
  {
    title: 'معلمون ومعلمات',
    description: 'كادر من المعلمين والمعلمات يغطي المواد المختلفة.',
    Icon: UserCheck,
  },
  {
    title: 'جميع المراحل',
    description: 'من الابتدائي إلى الجامعي، بمناهج حكومية وأهلية ودولية.',
    Icon: GraduationCap,
  },
  {
    title: 'جميع مناطق المملكة',
    description: 'خدمة تصل إلى الطالب أينما كان في المملكة.',
    Icon: MapPin,
  },
  {
    title: 'خطة فردية',
    description: 'نحدد الاحتياج أولًا، ثم نبني خطة متابعة مناسبة.',
    Icon: Compass,
  },
  {
    title: 'برامج دعم مساند',
    description: 'صعوبات التعلم والتخاطب والتوحد ضمن أهداف تعليمية واضحة.',
    Icon: HeartHandshake,
  },
  {
    title: 'تنسيق ومتابعة',
    description: 'تواصل واضح مع ولي الأمر وتنسيق مستمر مع المعلم المناسب.',
    Icon: BookOpen,
  },
]

export function WhyUs() {
  return (
    <Section id="why-us" tone="white">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="لماذا بيرفكت"
            title={
              <>
                تفاصيل صغيرة تصنع فرقًا في <span className="text-gold-700">رحلة التعلم</span>
              </>
            }
            description="لا نبدأ بالحلول الجاهزة. نبدأ بالاستماع، ثم نرتّب الخطوات، ونختار المعلم المناسب، ونبقى على تواصل معك."
          />

          <ul className="mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {reasons.map(({ title, description, Icon }, index) => (
              <Reveal as="li" key={title} delay={index * 0.04} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/15 bg-cream-100 text-gold-700">
                  <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[15px] font-extrabold text-navy">{title}</span>
                  <span className="mt-1 block text-[13px] leading-loose text-navy/65">
                    {description}
                  </span>
                </span>
              </Reveal>
            ))}
          </ul>

          <blockquote className="mt-9 border-s-2 border-gold ps-5">
            <p className="text-lg font-bold leading-relaxed text-navy">
              الفهم قبل الحفظ، والخطة قبل الحل.
            </p>
            <footer className="mt-1.5 text-xs font-medium text-navy/65">منهجية أكاديمية بيرفكت</footer>
          </blockquote>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] pb-8 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -bottom-2 -end-3 h-full w-full rounded-[2rem] border border-gold/30"
          />
          <ImagePlaceholder
            imageKey="whyUs"
            rounded="rounded-[2rem]"
            className="relative shadow-soft ring-1 ring-navy/10"
          />

          <div className="absolute -bottom-2 start-4 flex max-w-[260px] items-center gap-3 rounded-2xl border border-navy/10 bg-cream-50/95 px-4 py-3 shadow-soft backdrop-blur">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold-200">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-extrabold text-navy">خطة تُبنى على الاحتياج</p>
              <p className="mt-0.5 text-[11px] text-navy/65">تحديد المستوى ثم اختيار المعلم</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default WhyUs
