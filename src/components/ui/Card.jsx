import { cn } from '../../lib/cn'

export function Card({ as: Tag = 'div', hover = false, className, children, ...props }) {
  return (
    <Tag
      className={cn(
        'relative rounded-3xl border border-navy/[0.08] bg-white shadow-card',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Card
