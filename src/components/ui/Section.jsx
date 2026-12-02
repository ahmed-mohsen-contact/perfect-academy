import { cn } from '../../lib/cn'
import { Container } from './Container'
import { PatternIslamic } from './PatternIslamic'

const tones = {
  default: '',
  cream: 'bg-cream',
  sand: 'bg-cream-200',
  white: 'bg-white',
  navy: 'bg-navy text-cream',
}

export function Section({
  id,
  tone = 'default',
  pattern = false,
  className,
  containerClassName,
  children,
  ...props
}) {
  return (
    <section
      id={id}
      className={cn('relative py-16 md:py-24 lg:py-28', tones[tone], className)}
      {...props}
    >
      {pattern ? (
        <PatternIslamic
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full',
            tone === 'navy' ? 'text-cream/[0.055]' : 'text-navy/[0.045]',
          )}
        />
      ) : null}
      <Container className={cn('relative', containerClassName)}>{children}</Container>
    </section>
  )
}

export default Section
