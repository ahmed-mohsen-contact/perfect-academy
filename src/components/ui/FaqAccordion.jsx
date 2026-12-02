import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/cn'

export function FaqAccordion({ items, className }) {
  const [openIndex, setOpenIndex] = useState(0)
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <div className={cn('divide-y divide-navy/10 border-y border-navy/10', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-faq-button-${index}`
        const panelId = `${baseId}-faq-panel-${index}`

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="group flex w-full items-start justify-between gap-4 py-5 text-start sm:py-6"
              >
                <span
                  className={cn(
                    'text-[15px] font-bold leading-relaxed transition-colors sm:text-base',
                    isOpen ? 'text-navy' : 'text-navy/80 group-hover:text-navy',
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'rotate-45 border-gold bg-gold text-navy'
                      : 'border-navy/15 bg-cream-100 text-navy/70 group-hover:border-gold/50',
                  )}
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pe-11 text-[15px] leading-loose text-navy/65">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FaqAccordion
