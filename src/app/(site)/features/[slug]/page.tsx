import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaBand from '@/components/CtaBand'
import { Breadcrumbs, Button, Container, Eyebrow, Faq, H2, Screenshot, StepNumber } from '@/components/ui'
import { LANDINGS, LANDING_BY_SLUG } from '@/content/landings'
import { BOOK_CALL_URL, SETUP_CALL_MINUTES, SIGNUP_URL, TRIAL_DAYS } from '@/lib/site'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'
import { screen } from '@/lib/screens'

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = LANDING_BY_SLUG[params.slug]
  if (!l) return {}
  return pageMetadata({ title: l.seoTitle, description: l.description, path: `/features/${l.slug}` })
}

export default function FeatureLandingPage({ params }: { params: { slug: string } }) {
  const l = LANDING_BY_SLUG[params.slug]
  if (!l) notFound()
  const faq = [{ q: l.question, a: l.answer }, ...l.faq]
  const others = LANDINGS.filter((x) => x.slug !== l.slug)
  // `landing` tells the sign-up which page sent the visitor, the way `trade` does on /industries.
  const signup = `${SIGNUP_URL}?landing=${l.slug}`
  const heroSrc = screen(l.heroPhone.src)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faq)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }, { name: l.name, path: `/features/${l.slug}` }])) }} />

      {/* Hero — the ad's promise, the one thing to do next, and the screen the ad showed */}
      <section>
        <Container className="flex flex-wrap items-center gap-12 pb-12 pt-10 sm:pt-16">
          <div className="flex min-w-0 flex-1 basis-[460px] flex-col gap-5">
            <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Features', href: '/features' }, { name: l.name }]} />
            <Eyebrow>{l.eyebrow}</Eyebrow>
            <h1 className="text-[38px] font-extrabold leading-[1.05] tracking-[-1.2px] sm:text-[54px] sm:tracking-[-1.6px]">{l.headline}</h1>
            <p className="max-w-[540px] text-[17px] leading-relaxed text-muted sm:text-[19px]">{l.sub}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <Button href={signup}>Start free — no card needed</Button>
              <Button href={BOOK_CALL_URL} variant="secondary">Book a demo</Button>
            </div>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-faint">
              <span>✓ Free forever for owner-operators</span>
              <span>✓ {TRIAL_DAYS}-day trial of the Team plan</span>
              <span>✓ Set up with you on a {SETUP_CALL_MINUTES}-minute call</span>
            </p>
          </div>
          <div className="flex min-w-0 flex-1 basis-[320px] justify-center">
            {heroSrc ? (
              // eslint-disable-next-line @next/next/no-img-element -- transparent PNG that carries its own phone bezel
              <img src={heroSrc} alt={l.heroPhone.alt} width={640} height={1337} className="h-auto w-[280px] drop-shadow-2xl sm:w-[320px]" />
            ) : (
              <Screenshot kind="phone" label={`Mobile — ${l.name}`} />
            )}
          </div>
        </Container>
      </section>

      {/* The answer block — question heading + direct answer, for people and for answer engines */}
      <section className="border-y border-line bg-white py-14 sm:py-16">
        <Container className="flex flex-col gap-4">
          <Eyebrow>Straight answer</Eyebrow>
          <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.6px] sm:text-[30px]">{l.question}</h2>
          <p className="max-w-[820px] text-[17px] font-semibold leading-relaxed">{l.answer}</p>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-[88px]">
        <Container className="flex flex-col gap-10">
          <div className="grid gap-5 md:grid-cols-3">
            {l.benefits.map((b) => (
              <div key={b.title} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-7">
                <h3 className="text-xl font-extrabold">{b.title}</h3>
                <p className="text-base leading-relaxed text-muted">{b.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works + the screens */}
      <section className="border-y border-line bg-white py-16 sm:py-[88px]">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-[680px] flex-col gap-3">
            <Eyebrow>How it works</Eyebrow>
            <H2 className="sm:text-[40px]">{l.stepsTitle}</H2>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {l.steps.map((s, i) => (
              <li key={s.title} className="flex gap-3.5 rounded-2xl border border-line bg-ground p-6">
                <StepNumber n={i + 1} />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-extrabold">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-start justify-center gap-6">
            {l.shots.map((s) => (
              <figure key={s.label} className={`flex flex-col items-center gap-2.5 ${s.wide ? 'w-full basis-full' : s.kind === 'web' ? 'min-w-0 flex-1 basis-[420px]' : ''}`}>
                <Screenshot kind={s.kind} label={s.label} src={screen(s.src)} alt={s.alt} className={s.kind === 'web' ? 'w-full' : ''} />
                <figcaption className="text-center text-[13px] font-bold text-muted">{s.label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-sm text-faint">Screens show sample data for a made-up business.</p>
        </Container>
      </section>

      {/* Also included — the other ad themes, then everything */}
      <section className="py-16 sm:py-[88px]">
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-[680px] flex-col gap-3">
            <Eyebrow>Also included</Eyebrow>
            <H2 className="sm:text-[40px]">One app for the whole job.</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/features/${o.slug}`} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-7 transition-colors hover:border-brand-300">
                <Eyebrow>{o.eyebrow}</Eyebrow>
                <h3 className="text-xl font-extrabold">{o.headline}</h3>
                <span className="mt-1 text-sm font-bold text-brand-700">See {o.name.toLowerCase()} →</span>
              </Link>
            ))}
            <Link href={`/features#${l.featureId}`} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-7 transition-colors hover:border-brand-300">
              <Eyebrow>Everything else</Eyebrow>
              <h3 className="text-xl font-extrabold">Estimates, customer records, QuickBooks and more.</h3>
              <span className="mt-1 text-sm font-bold text-brand-700">All features →</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-white py-16 sm:py-[88px]">
        <Container className="flex flex-wrap gap-14">
          <div className="flex flex-1 basis-[320px] flex-col gap-3">
            <Eyebrow>{l.name}</Eyebrow>
            <H2 className="sm:text-[40px]">Good questions.</H2>
          </div>
          <div className="flex-[2] basis-[560px]">
            <Faq items={l.faq} />
          </div>
        </Container>
      </section>

      <CtaBand title={l.cta} body={`Free forever for owner-operators. Free for ${TRIAL_DAYS} days with a team. No card.`} secondary="Book a demo" />
    </>
  )
}
