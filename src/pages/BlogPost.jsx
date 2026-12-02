import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Home as HomeIcon,
  MessageCircle,
  Share2,
} from 'lucide-react'
import site from '../config/site'
import { formatArabicDate, getPostBySlug, getRelatedPosts } from '../lib/posts'
import { articleSchema, breadcrumbSchema } from '../lib/schema'
import { buildWhatsAppUrl } from '../lib/whatsapp'
import { renderMarkdown } from '../lib/markdown'
import { Seo } from '../components/ui/Seo'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { PostCard, readingTimeLabel } from '../components/blog/PostCard'
import { NotFound } from './NotFound'

export function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return <NotFound />
  }

  const related = getRelatedPosts(post, 3)
  const html = renderMarkdown(post.content)
  const canonicalPath = post.url
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${post.title}\n${site.domain.replace(/\/$/, '')}${post.url}`)}`

  return (
    <>
      <Seo
        path={canonicalPath}
        title={post.title}
        description={post.description}
        type="article"
        article={post}
        jsonLd={[
          articleSchema(post),
          breadcrumbSchema([
            { name: 'الرئيسية', path: '/' },
            { name: 'المدونة', path: '/blog' },
            { name: post.title, path: post.url },
          ]),
        ]}
      />

      <article>
        <header className="relative overflow-hidden bg-cream pb-10 pt-10 sm:pt-12 lg:pb-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 start-1/3 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.16),transparent)]"
          />

          <Container className="relative">
            <nav aria-label="مسار التصفح" className="text-xs font-medium text-navy/65">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="inline-flex items-center gap-1.5 transition hover:text-navy">
                    <HomeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    الرئيسية
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/blog" className="transition hover:text-navy">
                    المدونة
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="line-clamp-1 max-w-[16rem] font-bold text-navy sm:max-w-md">
                  {post.title}
                </li>
              </ol>
            </nav>

            <div className="mx-auto mt-8 max-w-4xl text-center">
              <span className="inline-flex rounded-full border border-gold/35 bg-gold-50 px-3.5 py-1.5 text-[12px] font-bold text-gold-800">
                {post.category}
              </span>
              <h1 className="mt-5 text-[1.85rem] font-extrabold leading-[1.4] text-navy sm:text-[2.4rem] lg:text-[3rem]">
                {post.title}
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-loose text-navy/65 sm:text-base">
                {post.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-navy/65">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  <time dateTime={post.date}>{formatArabicDate(post.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  {readingTimeLabel(post.readingMinutes)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {site.name}
                </span>
              </div>
            </div>
          </Container>
        </header>

        <Container>
          <ImagePlaceholder
            imageKey={`blog-${post.slug}`}
            src={post.cover || undefined}
            caption={post.coverNote}
            aspectRatio="3/2"
            rounded="rounded-[1.5rem] sm:rounded-[2rem]"
            priority
            className="mx-auto max-w-5xl shadow-soft ring-1 ring-navy/10"
          />
        </Container>

        <div className="bg-white py-12 md:py-16">
          <Container>
            <div className="mx-auto max-w-3xl">
              <div className="prose-ar" dangerouslySetInnerHTML={{ __html: html }} />

              <div className="mt-12 flex flex-col gap-4 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-bold text-navy">هل أفادك المقال؟ شاركه مع من يهمّه.</p>
                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-gold-800 transition hover:text-gold-900"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  مشاركة عبر واتساب
                  <span className="sr-only"> (يفتح في نافذة جديدة)</span>
                </a>
              </div>

              <div className="relative mt-10 overflow-hidden rounded-3xl border border-gold/25 bg-gold-50 p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-12 -top-12 h-40 w-40 rounded-full border border-gold/25"
                />
                <h2 className="text-xl font-extrabold text-navy sm:text-2xl">
                  تحتاج إلى دعم في تطبيق ما قرأته؟
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-loose text-navy/65">
                  أخبرنا بمرحلة الطالب واحتياجه، وسنساعدك في تحديد الخطوة المناسبة، سواء كانت
                  تأسيسًا أو متابعة أو مراجعة.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button
                    href={buildWhatsAppUrl(
                      `السلام عليكم، قرأت مقال «${post.title}» وأرغب بالاستفسار عن الدعم المناسب.`,
                    )}
                    icon={<MessageCircle className="h-5 w-5" />}
                  >
                    تواصل واتساب
                  </Button>
                  <Button
                    to="/#services"
                    variant="secondary"
                    icon={<ArrowLeft className="h-4 w-4" />}
                    iconPosition="end"
                  >
                    استعرض الخدمات
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </article>

      {related.length ? (
        <section className="relative bg-cream py-14 md:py-20" aria-labelledby="related-title">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-sm font-bold text-gold-700">اقرأ أيضًا</span>
                <h2 id="related-title" className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">
                  مقالات ذات صلة
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-gold-800 transition hover:text-gold-900"
              >
                كل المقالات
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}

export default BlogPost
