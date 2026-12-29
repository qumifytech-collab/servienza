import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import { Breadcrumbs, Button, Container, Eyebrow, Faq, H2, Lead } from '@/components/ui'
import { COMPETITOR_BY_SLUG } from '@/content/competitors'
import {
  HUB_DETAILED,
  HUB_FAQ,
  HUB_GENERAL,
  HUB_GLANCE,
  HUB_HOW_TO,
  HUB_JUMPS,
  HUB_LAST_CHECKED,
  HUB_LIGHT,
  HUB_PICK_OTHER,
  HUB_PICK_US,
  HUB_SPECIALISTS,
  HUB_WORKFLOWS,
  type HubGroup,
} from '@/content/compareHub'
import { ENTERPRISE, FREE, PAID, formatPrice } from '@/content/plans'
import { BOOK_CALL_URL, ENTERPRISE_CALL_URL, SIGNUP_URL, SITE_NAME, SITE_URL, TRIAL_DAYS } from '@/lib/site'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'

const TITLE = 'Servienza vs other field-service software: features, fit and pricing'
const DESCRIPTION =
  'Compare Servienza with Jobber, Housecall Pro, Skimmer, ServiceM8, Workiz, Yardbook, ZenMaid, Joist and other field-service tools, by what each one is built for.'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/compare' })

const th = 'px-6 py-5 text-left text-[13px] font-extrabold uppercase tracking-[0.8px]'
const ext = { rel: 'nofollow noopener', target: '_blank' } as const

function GroupTable({ g }: { g: HubGroup }) {
  return (
    <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
      <table className="w-full min-w-[760px] border-collapse text-[15px] leading-relaxed">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className={`w-[18%] text-faint ${th}`}>Tool</th>
            <th scope="col" className={`w-[38%] text-faint ${th}`}>{g.theirsHead}</th>
            <th scope="col" className={`w-[44%] bg-brand-50 text-brand-700 ${th}`}>{g.oursHead}</th>
          </tr>
        </thead>
        <tbody>
          {g.rows.map((r) => (
            <tr key={r.name} className="border-b border-line last:border-0">
              <th scope="row" className="px-6 py-4 text-left align-top font-bold">
                <a href={r.url} {...ext} className="text-brand-700 underline underline-offset-4 hover:text-brand-800">{r.name}</a>
              </th>
              <td className="px-6 py-4 align-top text-muted">{r.theirs}</td>
              <td className="bg-[#F7FDF9] px-6 py-4 align-top">
                {r.ours}
                {r.detailSlug && (
                  <>
                    {' '}
                    <Link href={`/compare/${r.detailSlug}`} className="font-bold text-brand-700 underline underline-offset-4 hover:text-brand-800">Full comparison</Link>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CompareHubPage() {
  const checked = new Date(HUB_LAST_CHECKED + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Servienza comparisons',
    itemListElement: HUB_DETAILED.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `${SITE_NAME} vs ${d.name}`, url: `${SITE_URL}/compare/${d.slug}` })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(HUB_FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Compare', path: '/compare' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(itemList) }} />

      <section>
        <Container className="flex flex-col gap-5 pb-10 pt-10 sm:pt-16">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Compare' }]} />
          <Eyebrow>Compare</Eyebrow>
          <h1 className="max-w-[860px] text-[36px] font-extrabold leading-[1.06] tracking-[-1.2px] sm:text-[50px] sm:tracking-[-1.5px]">
            Which field-service software fits your business?
          </h1>
          <p className="max-w-[820px] text-[17px] leading-relaxed text-muted sm:text-[19px]">
            {SITE_NAME} is one place to take bookings, schedule repeat work, run jobs from a phone, send estimates and invoices, and get paid. It is not the right tool for every company, so this page says where it fits and where another tool fits better.
          </p>
          <p className="max-w-[820px] text-[17px] font-semibold leading-relaxed sm:text-[19px]">
            <span className="text-faint">Short version:</span> {SITE_NAME} is simple enough to run from a phone, goes deep on repeat service and proof of work, and a real person sets everything up for you. It works for solo operators and growing teams.
          </p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>a]:whitespace-nowrap">
            <Button href={SIGNUP_URL}>Start free</Button>
            <Button href="#glance" variant="secondary">Compare the tools</Button>
            <Link href={BOOK_CALL_URL} className="px-2 py-3 text-[17px] font-bold text-brand-700 underline underline-offset-4 hover:text-brand-800">
              Book a demo
            </Link>
          </div>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-faint">
            <span>✓ {FREE.name} plan for the owner, forever</span>
            <span>✓ {TRIAL_DAYS}-day {PAID.name} trial, no card</span>
            <span>✓ {PAID.name} is {formatPrice(PAID.monthly)}/month for {PAID.seats} technicians</span>
          </p>
        </Container>
      </section>

      <nav aria-label="On this page">
        <Container className="flex flex-wrap gap-2.5 pb-14">
          {HUB_JUMPS.map((j) => (
            <a key={j.href} href={j.href} className="rounded-full border border-line bg-white px-4 py-3 text-sm font-bold text-ink hover:bg-ground">{j.label}</a>
          ))}
        </Container>
      </nav>

      <section className="border-y border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-7">
          <div className="flex max-w-[760px] flex-col gap-3">
            <H2 className="sm:text-[34px]">What does {SITE_NAME} do that a calendar and an invoice app don&rsquo;t?</H2>
            <Lead>Most tools on this page can schedule a job and send an invoice. These six steps are where {SITE_NAME} is different, so they are the ones to try in a demo.</Lead>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HUB_WORKFLOWS.map((w) => (
              <div key={w.title} className="flex flex-col gap-2 rounded-2xl border border-line bg-ground p-6">
                <h3 className="text-[19px] font-extrabold leading-snug">{w.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="glance" className="scroll-mt-20 py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-5">
          <div className="flex max-w-[760px] flex-col gap-3">
            <H2 className="sm:text-[34px]">Which tools should I look at for what I need most?</H2>
            <Lead>Start from your main need. The last column says plainly what {SITE_NAME} does and does not do there.</Lead>
          </div>
          <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
            <table className="w-full min-w-[760px] border-collapse text-[15px] leading-relaxed">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className={`w-[24%] text-faint ${th}`}>If you mostly need</th>
                  <th scope="col" className={`w-[30%] text-faint ${th}`}>Tools people compare</th>
                  <th scope="col" className={`w-[46%] bg-brand-50 text-brand-700 ${th}`}>Where {SITE_NAME} stands</th>
                </tr>
              </thead>
              <tbody>
                {HUB_GLANCE.map((r) => (
                  <tr key={r.need} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-4 text-left align-top font-bold">{r.need}</th>
                    <td className="px-6 py-4 align-top text-muted">{r.tools}</td>
                    <td className="bg-[#F7FDF9] px-6 py-4 align-top">{r.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section id="general" className="scroll-mt-20 border-y border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-6">
          <div className="flex max-w-[760px] flex-col gap-3">
            <H2 className="sm:text-[34px]">How does {SITE_NAME} compare with Jobber, Housecall Pro and Skimmer?</H2>
            <Lead>These three have a full page each, with a feature-by-feature table and prices for the same team size.</Lead>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {HUB_DETAILED.filter((d) => COMPETITOR_BY_SLUG[d.slug]).map((d) => (
              <div key={d.slug} className="flex flex-col gap-2 rounded-2xl border border-line bg-ground p-6">
                <h3 className="text-[22px] font-extrabold leading-snug">{d.name}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{d.body}</p>
                <Link href={`/compare/${d.slug}`} className="mt-auto pt-2 text-base font-extrabold text-brand-700 underline underline-offset-4 hover:text-brand-800">
                  {SITE_NAME} vs {d.name} →
                </Link>
              </div>
            ))}
          </div>
          <h3 className="mt-5 text-[22px] font-extrabold leading-snug">{HUB_GENERAL.title}</h3>
          <GroupTable g={HUB_GENERAL} />
        </Container>
      </section>

      <section className="py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-5">
          <div className="flex max-w-[760px] flex-col gap-3">
            <H2 className="sm:text-[34px]">How does {SITE_NAME} compare with software built for one trade?</H2>
            <Lead>A specialist goes deeper on its own trade. {SITE_NAME} runs the same booking, visit, report and invoice steps across every trade you offer.</Lead>
          </div>
          {HUB_SPECIALISTS.map((g) => (
            <div key={g.id} id={g.id} className="mt-4 flex scroll-mt-20 flex-col gap-4">
              <h3 className="text-[22px] font-extrabold leading-snug">{g.title}</h3>
              <GroupTable g={g} />
            </div>
          ))}
        </Container>
      </section>

      <section id="light" className="scroll-mt-20 border-y border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-6">
          <H2 className="sm:text-[34px]">What if I only use an invoice app, or a notebook?</H2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HUB_LIGHT.map((l) => (
              <div key={l.name} className="flex flex-col gap-2 rounded-2xl border border-line bg-ground p-6">
                <h3 className="text-[19px] font-extrabold leading-snug">
                  {l.url ? <a href={l.url} {...ext} className="text-brand-700 underline underline-offset-4 hover:text-brand-800">{l.name}</a> : l.name}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted">{l.body}</p>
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
                {HUB_PICK_US.map((t) => (<li key={t} className="flex gap-2.5"><span className="font-extrabold text-brand-600">✓</span>{t}</li>))}
              </ul>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-8">
              <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.5px]">Another tool may suit you better if…</h2>
              <ul className="space-y-2.5 text-base leading-relaxed">
                {HUB_PICK_OTHER.map((t) => (<li key={t} className="flex gap-2.5"><span aria-hidden="true">•</span>{t}</li>))}
              </ul>
              <p className="mt-1 text-sm text-faint">We&rsquo;d rather you pick the right tool than pick us and leave.</p>
            </div>
          </div>
          <p className="text-base leading-relaxed text-muted">
            Running a larger team, or need {SITE_NAME} connected to your other systems? The {ENTERPRISE.name} plan is shaped around your team size, with dedicated onboarding and a point of contact.{' '}
            <Link href={ENTERPRISE_CALL_URL} className="font-bold text-brand-700 underline underline-offset-4 hover:text-brand-800">{ENTERPRISE.cta}</Link>
          </p>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-6">
          <div className="flex max-w-[760px] flex-col gap-3">
            <H2 className="sm:text-[34px]">How do I compare tools for my own business?</H2>
            <Lead>Write down one normal month before you look at feature lists. Then price each tool for that month: the plan, the users, the add-ons and the card fees.</Lead>
          </div>
          <ol className="grid list-decimal gap-x-10 gap-y-2.5 pl-6 text-base leading-relaxed sm:grid-cols-2 lg:grid-cols-3">
            {HUB_HOW_TO.map((q) => (<li key={q}>{q}</li>))}
          </ol>
          <p className="max-w-[760px] text-[15px] leading-relaxed text-faint">A free plan is not cheaper if it leaves out the step you need. A specialist is not better if you also do other kinds of work.</p>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-20 py-16 sm:py-[72px]">
        <Container className="flex flex-wrap gap-14">
          <div className="flex-1 basis-[320px]">
            <H2 className="sm:text-[34px]">Questions owners ask</H2>
          </div>
          <div className="flex-[2] basis-[560px]">
            <Faq items={HUB_FAQ} />
          </div>
        </Container>
      </section>

      <CtaBand title="See it with your own customers in it." body="Start free, or book a demo and we set everything up for you." secondary="Book a demo" stores={false} />

      <div className="bg-ink px-4 pb-2 pt-8 text-center text-[13px] leading-relaxed text-[#8A9099]">
        <Container>
          Competitor details come from each vendor&rsquo;s own website, as of {checked}. Product names are trademarks of their owners, and {SITE_NAME} is not affiliated with any of them. Spot something out of date? Tell us and we&rsquo;ll fix it.
        </Container>
      </div>
    </>
  )
}
