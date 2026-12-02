import { ArrowLeft, MessageCircle } from 'lucide-react'
import { faqs } from '../../content/faq'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { FaqAccordion } from '../ui/FaqAccordion'

export function FaqSection() {
  return (
    <Section id="faq" tone="white">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="الأسئلة الشائعة"
            title={
              <>
                إجابات قبل أن <span className="text-gold-700">تبدأ</span>
              </>
            }
            description="جمعنا الأسئلة التي تصلنا كثيرًا. إن لم تجد إجابتك، فاستفسارك عبر واتساب هو أسرع طريق."
          />

          <a
            href={buildWhatsAppUrl('السلام عليكم، لدي سؤال لم أجد إجابته في صفحة الأسئلة الشائعة.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-navy/10 bg-cream-100 p-4 text-start transition hover:border-gold/40 hover:bg-cream-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold-200">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[13px] font-bold text-navy">لم تجد إجابتك؟</span>
              <span className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-navy/65">
                اسألنا عبر واتساب
                <ArrowLeft className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
              </span>
            </span>
          </a>
        </div>

        <FaqAccordion items={faqs} />
      </div>
    </Section>
  )
}

export default FaqSection
