import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaBand from '@/components/CtaBand'
import { Markdown } from '@/components/Markdown'
import { Breadcrumbs, Button, Container } from '@/components/ui'
import { allPosts, fmtDate, getPost } from '@/lib/blog'
import { TRADE_BY_SLUG } from '@/content/trades'
import { BOOK_CALL_URL, SIGNUP_URL, SITE_NAME, SITE_URL, TRIAL_DAYS } from '@/lib/site'
import { blogPostingJsonLd, breadcrumbJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug)
  if (!p) return {}
  const m = pageMetadata({ title: p.title, description: p.description, path: `/blog/${p.slug}`, noIndex: p.draft })
  return {
    ...m,
    openGraph: {
      ...m.openGraph,
      type: 'article',
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      ...(p.image ? { images: [{ url: `${SITE_URL}${p.image}` }] } : {}),
    },
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug)
  if (!p) notFound()
  const trade = p.trade ? TRADE_BY_SLUG[p.trade] : undefined
  const more = allPosts().filter((x) => x.slug !== p.slug).slice(0, 3)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(blogPostingJsonLd(p)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }])) }} />

      <article>
        <Container className="flex flex-col gap-5 pb-8 pt-10 sm:pt-16">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: p.title }]} />
          <h1 className="max-w-[860px] text-[34px] font-extrabold leading-[1.08] tracking-[-1.1px] sm:text-[48px] sm:tracking-[-1.5px]">{p.title}</h1>
          <p className="max-w-[760px] text-[17px] leading-relaxed text-muted sm:text-[19px]">{p.description}</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-semibold text-faint">
            <span>{SITE_NAME}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={p.date}>{fmtDate(p.date)}</time>
            {p.updated && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {fmtDate(p.updated)}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{p.readingMinutes} min read</span>
            {trade && (
              <>
                <span aria-hidden="true">·</span>
                <Link href={`/industries/${trade.slug}`} className="text-brand-700 hover:underline">{trade.short}</Link>
              </>
            )}
          </p>
        </Container>

        <Container className="pb-16 sm:pb-[72px]">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,720px)_280px] lg:gap-16">
            <div className="min-w-0">
              <Markdown>{p.body}</Markdown>
            </div>
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[20px] border border-line bg-white p-6">
                <p className="text-[13px] font-extrabold uppercase tracking-[1px] text-brand-700">Try it on tomorrow&rsquo;s jobs</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {SITE_NAME} does the scheduling, estimates, invoices and customer texts for small service businesses. The owner-only plan is free forever; Team is free for {TRIAL_DAYS} days, no card.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button href={SIGNUP_URL} size="md">Start free</Button>
                  <Button href={BOOK_CALL_URL} variant="secondary" size="md">Book a setup call</Button>
                </div>
                {trade && (
                  <p className="mt-4 text-[14px] text-muted">
                    See how it works for <Link href={`/industries/${trade.slug}`} className="font-semibold text-brand-700 hover:underline">{trade.name.toLowerCase()} businesses</Link>.
                  </p>
                )}
              </div>
              {more.length > 0 && (
                <div className="mt-6">
                  <p className="text-[13px] font-extrabold uppercase tracking-[1px] text-faint">More reading</p>
                  <ul className="mt-3 space-y-3">
                    {more.map((m) => (
                      <li key={m.slug}>
                        <Link href={`/blog/${m.slug}`} className="text-[15px] font-bold leading-snug text-ink hover:text-brand-700">{m.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </article>

      <CtaBand />
    </>
  )
}
