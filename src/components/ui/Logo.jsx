import { cn } from '../../lib/cn'

export function Logo({ className, imgClassName, onDark = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center',
        onDark && 'rounded-2xl bg-cream px-3 py-1.5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]',
        className,
      )}
    >
      <img
        src="/logo.svg"
        alt="أكاديمية بيرفكت"
        width={300}
        height={100}
        className={cn('h-11 w-auto sm:h-12', imgClassName)}
        decoding="async"
      />
    </span>
  )
}

export default Logo
