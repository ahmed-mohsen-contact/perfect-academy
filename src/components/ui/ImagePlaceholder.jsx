import {
  BookOpen,
  BookOpenCheck,
  Brain,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  PenLine,
  Users,
} from 'lucide-react'
import { images } from '../../config/images'
import { cn } from '../../lib/cn'
import { PatternIslamic } from './PatternIslamic'

const iconMap = {
  GraduationCap,
  BookOpen,
  BookOpenCheck,
  Users,
  HeartHandshake,
  Brain,
  PenLine,
  Image: ImageIcon,
}

function resolveIcon(icon) {
  if (!icon) return null
  if (typeof icon === 'string') return iconMap[icon] ?? ImageIcon
  return icon
}

/**
 * مكوّن الصور الموحّد.
 * - عند تمرير src (أو عند وجود src في images.js) يُعرض <img> حقيقي.
 * - وإلا يُعرض بديل بصري متكامل بالهوية.
 */
export function ImagePlaceholder({
  src,
  alt,
  aspectRatio,
  caption,
  icon,
  rounded = 'rounded-3xl',
  className,
  imageKey,
  priority = false,
  width,
  height,
  children,
}) {
  const slot = imageKey ? images[imageKey] : null
  const resolvedSrc = src ?? slot?.src ?? null
  const resolvedAlt = alt ?? slot?.alt ?? slot?.caption ?? 'صورة توضيحية'
  const resolvedCaption = caption ?? slot?.caption ?? ''
  const resolvedRatio = aspectRatio ?? slot?.ratio ?? '4/3'
  const Icon = resolveIcon(icon ?? slot?.icon) ?? ImageIcon

  const [slotWidth, slotHeight] = (slot?.size ?? '').split('x').map(Number)
  const imgWidth = width ?? (Number.isFinite(slotWidth) ? slotWidth : 1200)
  const imgHeight = height ?? (Number.isFinite(slotHeight) ? slotHeight : 900)

  if (resolvedSrc) {
    return (
      <figure
        className={cn('relative overflow-hidden bg-cream-200', rounded, className)}
        style={{ aspectRatio: resolvedRatio }}
      >
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          width={imgWidth}
          height={imgHeight}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className="h-full w-full object-cover"
        />
        {resolvedCaption ? <figcaption className="sr-only">{resolvedCaption}</figcaption> : null}
      </figure>
    )
  }

  const ratio = Number(resolvedRatio.split('/')[0]) / Number(resolvedRatio.split('/')[1])

  return (
    <div
      role="img"
      aria-label={`${resolvedAlt} — صورة توضيحية مؤقتة`}
      className={cn(
        'group relative isolate overflow-hidden bg-navy',
        rounded,
        className,
      )}
      style={{ aspectRatio: resolvedRatio }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(140deg,#071528_0%,#0B1F3A_38%,#1B3A61_66%,#8C6C2A_135%)]"
      />
      <PatternIslamic className="absolute inset-0 h-full w-full text-cream/[0.09]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_16%,rgba(227,200,127,0.34),transparent_52%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,21,40,0.72),transparent_58%)]"
      />

      <div aria-hidden="true" className="absolute inset-4 rounded-[inherit] border border-cream/10 sm:inset-5" />
      <span
        aria-hidden="true"
        className="absolute start-5 top-5 h-9 w-9 rounded-ss-2xl border-s border-t border-gold/70 sm:start-6 sm:top-6"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-5 end-5 h-9 w-9 rounded-ee-2xl border-b border-e border-gold/70 sm:bottom-6 sm:end-6"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-20 -start-16 h-60 w-60 rounded-full border border-cream/10"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-10 -start-4 h-40 w-40 rounded-full border border-cream/10"
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cream/20 bg-white/10 text-gold-200 shadow-insetGold backdrop-blur-sm sm:h-20 sm:w-20">
          <Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.4} aria-hidden="true" />
        </span>
        {resolvedCaption ? (
          <p className={cn('font-medium leading-relaxed text-cream/85', ratio < 1 ? 'mt-5 max-w-[15rem] text-[13px] sm:text-sm' : 'mt-4 max-w-xs text-[13px] sm:text-sm')}>
            {resolvedCaption}
          </p>
        ) : null}
        <span aria-hidden="true" className="mt-4 h-px w-10 bg-gold/60" />
      </div>

      {children}
    </div>
  )
}

export default ImagePlaceholder
