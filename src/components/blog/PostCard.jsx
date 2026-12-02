import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Clock3 } from 'lucide-react'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { Card } from '../ui/Card'
import { formatArabicDate } from '../../lib/posts'

export function readingTimeLabel(minutes) {
  if (minutes === 1) return 'دقيقة قراءة'
  if (minutes === 2) return 'دقيقتان قراءة'
  if (minutes >= 3 && minutes <= 10) return `${minutes} دقائق قراءة`
  return `${minutes} دقيقة قراءة`
}

export function PostCard({ post, featured = false }) {
  const imageKey = `blog-${post.slug}`

  if (featured) {
    return (
      <Card hover className="group mt-10 overflow-hidden">
        <div className="grid md:grid-cols-[1.02fr_0.98fr]">
          <Link to={post.url} className="relative block" tabIndex={-1}>
            <ImagePlaceholder
              imageKey={imageKey}
              src={post.cover || undefined}
              caption={post.coverNote}
              aspectRatio="3/2"
              rounded="rounded-none"
              className="h-full min-h-[260px]"
            />
            <span className="absolute start-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-bold text-gold-800 shadow-sm">
              أحدث مقال
            </span>
          </Link>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <span className="text-xs font-bold text-gold-700">{post.category}</span>
            <h2 className="mt-3 text-xl font-extrabold leading-snug text-navy sm:text-2xl">
              <Link to={post.url} className="transition hover:text-gold-800">
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-loose text-navy/65">{post.description}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-navy/70">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                <time dateTime={post.date}>{formatArabicDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                {readingTimeLabel(post.readingMinutes)}
              </span>
            </div>

            <Link
              to={post.url}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-800 transition hover:text-gold-900"
            >
              اقرأ المقال
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card hover className="group flex h-full flex-col overflow-hidden">
      <Link to={post.url} className="relative block" tabIndex={-1}>
        <ImagePlaceholder
          imageKey={imageKey}
          src={post.cover || undefined}
          caption={post.coverNote}
          aspectRatio="3/2"
          rounded="rounded-none"
        />
        <span className="absolute start-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[10px] font-bold text-gold-800 shadow-sm">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11px] font-medium text-navy/70">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            <time dateTime={post.date}>{formatArabicDate(post.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {readingTimeLabel(post.readingMinutes)}
          </span>
        </div>

        <h3 className="mt-3 text-[17px] font-extrabold leading-snug text-navy">
          <Link to={post.url} className="transition hover:text-gold-800">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-loose text-navy/65">
          {post.description}
        </p>

        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13px] font-bold text-gold-800">
          اقرأ المقال
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Card>
  )
}

export default PostCard
