import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaBand from '@/components/CtaBand'
import { Breadcrumbs, Button, Container, Faq, H2, Lead, StepNumber } from '@/components/ui'
import { COMPETITORS, COMPETITOR_BY_SLUG, WORKFLOWS, type Competitor, type PriceCell } from '@/content/competitors'
import { ENTERPRISE, EXTRA_SEAT_ANNUAL, EXTRA_SEAT_MONTHLY, FREE, PAID, formatPrice } from '@/content/plans'
import { BOOK_CALL_URL, ENTERPRISE_CALL_URL, SETUP_CALL_MINUTES, SIGNUP_URL, SITE_NAME, TRIAL_DAYS } from '@/lib/site'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = COMPETITOR_BY_SLUG[params.slug]
  if (!c) return {}
  return pageMetadata({
    title: c.metaTitle ?? `Servienza vs ${c.name}: features and pricing compared`,
    description: c.metaDescription ?? `Considering ${c.name}? Compare it with Servienza for the same team size and billing period: price, features held back to upper plans, setup help, payments and QuickBooks, with the date we checked. Plus how to switch.`,
    path: `/compare/${c.slug}`,
  })
}

function fmtDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/** Servienza's side of a price row, worked out from plans.ts so it cannot drift from /pricing. */
function ourPrice(row: Competitor['priceRows'][number]): { monthly: PriceCell; yearly: PriceCell } {
  if (row.ours === 'free') {
    const cell = { price: formatPrice(FREE.monthly), plan: `${FREE.name} plan` }
    return { monthly: cell, yearly: cell }
  }
  const extra = Math.max(0, row.users - PAID.seats)
  const plan = extra === 0 ? PAID.name : `${PAID.name} + ${extra} ${extra === 1 ? 'seat' : 'seats'}`
  const monthly = PAID.monthly + extra * (EXTRA_SEAT_MONTHLY ?? 0)
  const yearly = Math.round(((PAID.annual ?? PAID.monthly * 12) + extra * EXTRA_SEAT_ANNUAL) / 12)
  return { monthly: { price: formatPrice(monthly), plan }, yearly: { price: formatPrice(yearly), plan } }
}

function PriceTd({ cell, ours = false }: { cell: PriceCell; ours?: boolean }) {
  return (
    <td className={`px-6 py-4 ${ours ? 'bg-[#F7FDF9]' : ''}`}>
      <div className={cell.muted ? 'pt-1 text-base font-bold text-faint' : 'text-xl font-extrabold'}>{cell.price}</div>
      {cell.plan && <div className="text-sm text-faint">{cell.plan}</div>}
    </td>
  )
}

export default function ComparePage({ params }: { params: { slug: string } }) {
  const c = COMPETITOR_BY_SLUG[params.slug]
  if (!c) notFound()
  const checked = fmtDate(c.lastChecked)
  const pw = c.priceWording ?? {
    heading: 'What each costs for the same team',
    intro: 'Same number of users, same billing period.',
    rowHead: 'Your team',
    closing: 'Which one costs less depends on the plan and the size of your team.',
  }
  const priceHead = 'px-6 py-5 text-left text-[13px] font-extrabold uppercase tracking-[0.8px]'
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(c.faq)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Compare', path: '/pricing' }, { name: c.name, path: `/compare/${c.slug}` }])) }} />

      <section>
        <Container className="flex flex-col gap-5 pb-12 pt-10 sm:pt-16">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Pricing', href: '/pricing' }, { name: `Compare with ${c.name}` }]} />
          <h1 className="max-w-[860px] text-[36px] font-extrabold leading-[1.06] tracking-[-1.2px] sm:text-[50px] sm:tracking-[-1.5px]">
            Considering {c.name}? Compare it with {SITE_NAME}
          </h1>
          <p className="max-w-[820px] text-[17px] font-semibold leading-relaxed sm:text-[19px]">
            <span className="text-faint">Short version:</span> {c.verdict}
          </p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>a]:whitespace-nowrap">
            <Button href={SIGNUP_URL}>Start free</Button>
            <Button href="#compare" variant="secondary">Compare features and pricing</Button>
            <Link href={BOOK_CALL_URL} className="px-2 py-3 text-[17px] font-bold text-brand-700 underline underline-offset-4 hover:text-brand-800">
              Book a demo
            </Link>
          </div>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-faint">
            <span>✓ {FREE.name} plan for the owner, forever</span>
            <span>✓ {TRIAL_DAYS}-day {PAID.name} trial, no card</span>
            <span>✓ We set everything up for you</span>
          </p>
        </Container>
      </section>

      <section id="compare">
        <Container className="flex flex-col gap-4 pb-14">
          <H2 className="sm:text-[34px]">Feature by feature</H2>
          <p className="text-[13px] text-faint">
            {c.name}&rsquo;s prices and features on this page were checked on <b>{checked}</b> against{' '}
            {c.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ' and '}
                <a href={s.url} rel="nofollow noopener" target="_blank" className="underline hover:text-ink">{s.label}</a>
              </span>
            ))}
            . Spot something out of date? Tell us and we&rsquo;ll fix it.
          </p>
          <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
            <table className="w-full min-w-[720px] border-collapse text-[15px]">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-[30%] px-6 py-5 text-left text-[13px] font-extrabold uppercase tracking-[0.8px] text-faint">What matters day to day</th>
                  <th scope="col" className="w-[35%] bg-brand-50 px-6 py-5 text-left text-base font-extrabold text-brand-700">{SITE_NAME}</th>
                  <th scope="col" className="w-[35%] px-6 py-5 text-left text-base font-extrabold">{c.name}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.label} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-4 text-left align-top font-bold">{r.label}</th>
                    <td className="bg-[#F7FDF9] px-6 py-4 align-top">{r.ours}</td>
                    <td className="px-6 py-4 align-top text-muted">{r.theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section id="pricing">
        <Container className="flex flex-col gap-4 pb-16 sm:pb-[72px]">
          <H2 className="sm:text-[34px]">{pw.heading}</H2>
          <p className="text-[13px] text-faint">
            {pw.intro} Checked on <b>{checked}</b> against{' '}
            <a href={c.sources[0].url} rel="nofollow noopener" target="_blank" className="underline hover:text-ink">{c.sources[0].label}</a> and{' '}
            <Link href="/pricing" className="underline hover:text-ink">{SITE_NAME} pricing</Link>.
          </p>
          <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
            <table className="w-full min-w-[760px] border-collapse text-base">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className={`w-[28%] text-faint ${priceHead}`}>{pw.rowHead}</th>
                  <th scope="col" className={`w-[18%] bg-brand-50 text-brand-700 ${priceHead}`}>{SITE_NAME}, monthly</th>
                  <th scope="col" className={`w-[18%] bg-brand-50 text-brand-700 ${priceHead}`}>{SITE_NAME}, yearly</th>
                  <th scope="col" className={`w-[18%] text-faint ${priceHead}`}>{c.name}, monthly</th>
                  <th scope="col" className={`w-[18%] text-faint ${priceHead}`}>{c.name}, yearly</th>
                </tr>
              </thead>
              <tbody>
                {c.priceRows.map((r) => {
                  const ours = ourPrice(r)
                  return (
                    <tr key={r.label} className="border-b border-line last:border-0">
                      <th scope="row" className="px-6 py-4 text-left font-bold">{r.label}</th>
                      <PriceTd cell={ours.monthly} ours />
                      <PriceTd cell={ours.yearly} ours />
                      <PriceTd cell={r.monthly} />
                      <PriceTd cell={r.yearly} />
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm leading-relaxed text-faint">
            Prices are per month in US dollars; yearly columns show the monthly cost when billed once a year. {SITE_NAME}&rsquo;s {FREE.name} plan is for the owner only; {PAID.name} includes {PAID.seats} users
            {EXTRA_SEAT_MONTHLY ? ` and each extra seat is ${formatPrice(EXTRA_SEAT_MONTHLY)} a month` : ''}. {c.priceNote} {pw.closing}
          </p>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-7">
          <div className="flex max-w-[760px] flex-col gap-3">
            <H2 className="sm:text-[34px]">More than a calendar and an invoice</H2>
            <Lead>Most tools schedule a job and send a bill. {SITE_NAME} also covers what happens in between, from the phone.</Lead>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOWS.map((w) => (
              <div key={w.title} className="flex flex-col gap-2 rounded-2xl border border-line bg-ground p-6">
                <h3 className="text-[19px] font-extrabold leading-snug">{w.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-5">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-3.5 rounded-[20px] border border-brand-200 bg-brand-50 p-8">
              <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.5px] text-brand-800">Pick {SITE_NAME} if…</h2>
              <ul className="space-y-2.5 text-base leading-relaxed">
                {c.pickUsIf.map((t) => (<li key={t} className="flex gap-2.5"><span className="font-extrabold text-brand-600">✓</span>{t}</li>))}
              </ul>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-8">
              <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.5px]">{c.name} may suit you better if…</h2>
              <ul className="space-y-2.5 text-base leading-relaxed">
                {c.pickThemIf.map((t) => (<li key={t} className="flex gap-2.5"><span aria-hidden="true">•</span>{t}</li>))}
              </ul>
              <p className="mt-1 text-sm text-faint">We&rsquo;d rather you pick the right tool than pick us and leave.</p>
            </div>
          </div>
          <p className="text-base leading-relaxed text-muted">
            Running a larger team? {SITE_NAME} works for you too. The {ENTERPRISE.name} plan is shaped around your team size, with dedicated onboarding and a point of contact.{' '}
            <Link href={ENTERPRISE_CALL_URL} className="font-bold text-brand-700 underline underline-offset-4 hover:text-brand-800">{ENTERPRISE.cta}</Link>
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-wrap items-center gap-12">
          <div className="flex flex-1 basis-[440px] flex-col gap-3.5">
            <H2 className="sm:text-[34px]">How do I switch from {c.name} to {SITE_NAME}?</H2>
            <p className="text-[17px] font-semibold leading-relaxed">{c.switching}</p>
          </div>
          <ol className="flex flex-1 basis-[420px] flex-col gap-3">
            {[
              <><b>Export</b> your {c.exportNoun} from {c.name}: {c.exportHint}.</>,
              <><b>Send us the file.</b> We import your customers and their addresses, and help you set up repeat schedules on the {SETUP_CALL_MINUTES}-minute call.</>,
              <><b>Run next week in {SITE_NAME}.</b> Cancel {c.name} when you&rsquo;re comfortable.</>,
            ].map((node, i) => (
              <li key={i} className="flex gap-4 rounded-[14px] border border-line bg-white p-[18px]">
                <StepNumber n={i + 1} filled={false} />
                <span className="text-[15px] leading-relaxed">{node}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-wrap gap-14">
          <div className="flex-1 basis-[320px]">
            <H2 className="sm:text-[34px]">People switching from {c.name} ask</H2>
          </div>
          <div className="flex-[2] basis-[560px]">
            <Faq items={c.faq} />
          </div>
        </Container>
      </section>

      <CtaBand title="See it with your own customers." body={`${TRIAL_DAYS}-day free trial, no card. We import your customers, and you can keep ${c.name} running alongside until you’re sure.`} secondary="Book a demo" stores={false} />

      <div className="bg-ink px-4 pb-2 pt-8 text-center text-[13px] leading-relaxed text-[#8A9099]">
        <Container>
          {c.name} is a trademark of {c.owner}. {SITE_NAME} is not affiliated with {c.name}. Comparison based on publicly available information as of {checked}.
        </Container>
      </div>
    </>
  )
}
