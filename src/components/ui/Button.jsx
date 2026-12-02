import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

const variants = {
  primary:
    'bg-gold text-navy shadow-gold hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_18px_42px_-14px_rgba(201,162,75,0.65)] active:translate-y-0',
  secondary:
    'border border-navy/15 bg-white/70 text-navy hover:-translate-y-0.5 hover:border-navy/30 hover:bg-white active:translate-y-0',
  navy:
    'bg-navy text-cream shadow-card hover:-translate-y-0.5 hover:bg-navy-800 active:translate-y-0',
  outlineLight:
    'border border-cream/30 bg-white/5 text-cream hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/10 active:translate-y-0',
  ghost: 'text-navy hover:bg-navy/[0.06]',
  link: 'px-0 py-0 text-gold-800 hover:text-gold-900',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-[15px] sm:px-6 sm:py-3',
  lg: 'px-6 py-3.5 text-base sm:px-7',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  to,
  icon,
  iconPosition = 'start',
  type = 'button',
  ...props
}) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-full font-bold leading-none transition-all duration-200',
    variants[variant],
    variant !== 'link' && sizes[size],
    className,
  )

  const content = (
    <>
      {icon && iconPosition === 'start' ? (
        <span className="shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === 'end' ? (
        <span className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    const isExternal = /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
        {isExternal ? <span className="sr-only"> (يفتح في نافذة جديدة)</span> : null}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}

export default Button
