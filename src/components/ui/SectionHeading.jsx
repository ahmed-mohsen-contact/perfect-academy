import { cn } from '../../lib/cn'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  tone = 'light',
  className,
  id,
}) {
  const isDark = tone === 'dark'

  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <div
          className={cn(
            'flex items-center gap-3',
            align === 'center' && 'justify-center',
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          <span
            className={cn(
              'text-sm font-bold',
              isDark ? 'text-gold-300' : 'text-gold-700',
            )}
          >
            {eyebrow}
          </span>
          {align === 'center' ? <span aria-hidden="true" className="h-px w-8 bg-gold" /> : null}
        </div>
      ) : null}

      <h2
        id={id}
        className={cn(
          'mt-4 text-[1.75rem] font-extrabold leading-[1.35] sm:text-[2.1rem] lg:text-[2.55rem]',
          isDark ? 'text-cream' : 'text-navy',
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            'mt-4 text-[15px] leading-loose sm:text-base lg:text-[17px]',
            isDark ? 'text-cream/70' : 'text-navy/65',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionHeading
