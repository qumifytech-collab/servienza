import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import { Breadcrumbs, Container, Eyebrow } from '@/components/ui'
import { allPosts, fmtDate } from '@/lib/blog'
import { TRADE_BY_SLUG } from '@/content/trades'
import { breadcrumbJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Blog — running a small service business',
  description:
    'Practical articles for pool, lawn, HVAC, plumbing and other small home-service businesses: pricing, routes, service agreements, getting paid and not missing calls.',
  path: '/blog',
})

export default function BlogIndex() {
  const posts = allPosts()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])) }} />
      <section>
        <Container className="flex flex-col gap-5 pb-10 pt-10 sm:pt-16">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog' }]} />
          <Eyebrow>Blog</Eyebrow>
          <h1 className="max-w-[820px] text-[36px] font-extrabold leading-[1.06] tracking-[-1.2px] sm:text-[50px] sm:tracking-[-1.5px]">
            Running a small service business, one problem at a time
          </h1>
          <p className="max-w-[720px] text-[17px] leading-relaxed text-muted sm:text-[19px]">
            Short, practical pieces for owners who do the work themselves: pricing, routes, agreements, getting paid, and the calls you miss while you&rsquo;re on a job.
          </p>
        </Container>
      </section>

      <section>
        <Container className="pb-16 sm:pb-[72px]">
          {posts.length === 0 ? (
            <p className="text-muted">First articles are on their way.</p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2">
              {posts.map((p) => {
                const trade = p.trade ? TRADE_BY_SLUG[p.trade] : undefined
                return (
                  <li key={p.slug} className="flex">
                    <Link href={`/blog/${p.slug}`} className="group flex w-full flex-col gap-3 rounded-[20px] border border-line bg-white p-6 transition-shadow hover:shadow-float sm:p-7">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold text-faint">
                        <time dateTime={p.date}>{fmtDate(p.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{p.readingMinutes} min read</span>
                        {trade && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-brand-700">{trade.short}</span>
                          </>
                        )}
                      </p>
                      <h2 className="text-[22px] font-extrabold leading-snug tracking-[-0.4px] group-hover:text-brand-700 sm:text-[24px]">{p.title}</h2>
                      <p className="text-[15px] leading-relaxed text-muted">{p.description}</p>
                      <span className="mt-auto pt-2 text-[15px] font-bold text-brand-700">Read →</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
