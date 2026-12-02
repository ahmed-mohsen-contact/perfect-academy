import { Link } from 'react-router-dom'
import { ArrowLeft, Home as HomeIcon, MessageCircle } from 'lucide-react'
import site from '../config/site'
import { posts } from '../lib/posts'
import { blogSchema, breadcrumbSchema } from '../lib/schema'
import { buildWhatsAppUrl } from '../lib/whatsapp'
import { Seo } from '../components/ui/Seo'
import { Container } from '../components/ui/Container'
import { PatternIslamic } from '../components/ui/PatternIslamic'
import { PostCard } from '../components/blog/PostCard'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'

export function Blog() {
  const [featured, ...rest] = posts

  return (
    <>
      <Seo
        path="/blog"
        title="المدونة"
        description="مقالات عملية من أكاديمية بيرفكت حول اختيار المدرس، صعوبات التعلم، المناهج الدراسية، وتأسيس القراءة والكتابة."
        type="website"
        jsonLd={[
          blogSchema(posts),
          breadcrumbSchema([
            { name: 'الرئيسية', path: '/' },
            { name: 'المدونة', path: '/blog' },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-cream pb-14 pt-10 sm:pt-12 lg:pb-20 lg:pt-16">
        <PatternIslamic className="pointer-events-none absolute inset-x-0 top-0 h-[420px] w-full text-navy/[0.045]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 start-1/3 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.18),transparent)]"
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
              <li aria-current="page" className="font-bold text-navy">
                المدونة
              </li>
            </ol>
          </nav>

          <div className="mt-7 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-50 px-4 py-1.5 text-[12px] font-bold text-gold-800">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              مدونة أكاديمية بيرفكت
            </span>
            <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.35] text-navy sm:text-[2.6rem] lg:text-[3rem]">
              مقالات تساعدك على اتخاذ <span className="text-gold-700">قرار أوضح</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-loose text-navy/65 sm:text-base">
              أفكار عملية لأولياء الأمور عن اختيار المدرس، ودعم صعوبات التعلم، وفهم المناهج،
              وتأسيس القراءة والكتابة.
            </p>
          </div>

          {featured ? <PostCard post={featured} featured /> : null}
        </Container>
      </section>

      <section className="relative bg-white py-14 md:py-20" aria-labelledby="all-articles-title">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm font-bold text-gold-700">مقالات أخرى</span>
              <h2 id="all-articles-title" className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">
                اقرأ أيضًا
              </h2>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-gold-800 transition hover:text-gold-900"
            >
              العودة إلى الرئيسية
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.06} className="h-full">
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-navy/[0.08] bg-cream-100 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-extrabold text-navy">لديك سؤال عن رحلة طفلك الدراسية؟</h2>
              <p className="mt-1.5 text-sm leading-loose text-navy/65">
                تواصل معنا وسنساعدك في تحديد نوع الدعم المناسب.
              </p>
            </div>
            <Button
              href={buildWhatsAppUrl(site.whatsapp.defaultMessage)}
              className="shrink-0"
              icon={<MessageCircle className="h-5 w-5" />}
            >
              تواصل واتساب
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Blog
