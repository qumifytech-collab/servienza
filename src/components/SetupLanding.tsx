import Link from 'next/link'
import BookCallChooser from '@/components/BookCallChooser'
import BookCallForm from '@/components/BookCallForm'
import { Breadcrumbs, Button, Check, Container, Eyebrow, Faq, H2, Lead, StepNumber } from '@/components/ui'
import { SETUP_EXTRAS, type SetupIcon, type SetupItem, type SetupPage } from '@/content/setup'
import { EXTRA_SEAT_MONTHLY, FREE_MONTHLY_PAYMENTS, PAID } from '@/content/plans'
import { CAL_LINK, SETUP_CALL_MINUTES, SUPPORT_HOURS, TRIAL_DAYS } from '@/lib/site'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString } from '@/lib/seo'

/** The one call to action on these pages. It matches the ad, word for word. */
export const SETUP_CTA = 'Book My Free Setup'
const BOOK_ANCHOR = '#book'

const PHONE_DISPLAY = '(561) 975-5547'
const PHONE_HREF = 'tel:+15619755547'

const ICON_PATHS: Record<SetupIcon, string[]> = {
  route: ['M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M9 16h5a4 4 0 0 0 4-4v-1'],
  calendar: ['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M16 2v4M8 2v4M3 10h18'],
  invoice: ['M6 2h12a1 1 0 0 1 1 1v19l-3-2-2 2-2-2-2 2-2-2-3 2V3a1 1 0 0 1 1-1z', 'M9 8h6M9 12h6'],
  books: ['M4 4h6v16H4z', 'M10 4h5v16h-5z', 'M15.5 6.5l3.9-1 3.1 12.6-3.9 1z'],
  team: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  card: ['M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M2 10h20'],
  doc: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M8 13h8M8 17h8'],
  globe: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M2 12h20', 'M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20z'],
  checklist: ['M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M9 14l2 2 4-4'],
  phone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'],
  people: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  tag: ['M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z', 'M7 7h.01'],
}

function ItemCard({ item }: { item: SetupItem }) {
  return (
    <li className="flex flex-col rounded-2xl border border-line bg-white p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICON_PATHS[item.icon].map((d) => <path key={d} d={d} />)}
          </svg>
        </span>
        {item.team && <span className="rounded-full border border-line bg-ground px-2.5 py-1 text-[12px] font-bold text-muted">Team plan</span>}
      </div>
      <h3 className="text-lg font-extrabold leading-snug">{item.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
    </li>
  )
}

function TeamNote() {
  return (
    <p className="max-w-[820px] text-sm leading-relaxed text-faint">
      Setup help is free on every plan. Items tagged Team plan are part of Team (${PAID.monthly} a month, {PAID.seats} technicians included). Every new account starts with {TRIAL_DAYS} days of Team, no card needed, so we can set all of it up on your call. If you never add a card you stay on the Free plan and nothing is deleted.{' '}
      <Link href="/pricing" className="font-bold text-brand-700 underline underline-offset-2">See pricing</Link>
    </p>
  )
}

/**
 * A free-setup page: the ad's promise, what the setup call covers, and the booking form on the
 * page itself (the same form and calendar as /book-a-call), so the visitor never lands on a
 * generic demo page after clicking a "free setup" offer.
 *
 * `page.slug` empty = /setup, the general page with the full list; otherwise /setup/<slug>.
 */
export default function SetupLanding({ page }: { page: SetupPage }) {
  const general = page.slug === ''
  const path = general ? '/setup' : `/setup/${page.slug}`
  const crumbs = general
    ? [{ name: 'Home', path: '/' }, { name: page.name, path }]
    : [{ name: 'Home', path: '/' }, { name: 'Free setup', path: '/setup' }, { name: page.name, path }]

  const faq = [
    {
      q: 'Is the setup really free?',
      a: `Yes. A real person sets Servienza up with you on a ${SETUP_CALL_MINUTES}-minute call, at no charge and with no card. Servienza itself has a Free plan for one owner, and a Team plan at $${PAID.monthly} a month if you have technicians.`,
    },
    {
      q: 'What do I need for the call?',
      a: 'Whatever you have today: a customer list in any form (a spreadsheet, an export from another app, or photos of a notebook), your prices, and the agreement you use if you have one. We load it while we talk.',
    },
    {
      q: 'How do my customers pay?',
      a: `We connect your Stripe account with you. Each invoice then goes out with a secure pay link, automatically, and reminders follow before and after the due date. The customer pays by card from the link; their card is not stored and nothing is charged without them. The Free plan includes ${FREE_MONTHLY_PAYMENTS} online payments a month and Team has no limit. Standard card-processing fees apply.`,
    },
    {
      q: 'How does online booking get onto my website?',
      a: 'We give you one line of code to paste into your site, or send it to whoever looks after the site. It adds a Book now button. Customers pick a service, a day and an arrival window from the times you have open, and nothing is booked until you approve it. No website? You get a booking link to share instead.',
    },
    {
      q: 'What is free, and what needs the Team plan?',
      a: `The Free plan is for one owner: customers, scheduling and repeat visits, online booking, estimates, checklists, agreements and invoices with pay links. Team is $${PAID.monthly} a month with ${PAID.seats} technicians included${EXTRA_SEAT_MONTHLY ? ` ($${EXTRA_SEAT_MONTHLY} for each extra)` : ''} and adds technician logins, QuickBooks Online sync, your own business number with missed-call voicemail as text, customer texts, best-route planning and the live technician map. Every new account starts with ${TRIAL_DAYS} days of Team.`,
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faq)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(crumbs)) }} />

      {/* Hero: the ad's promise and the one thing to do next */}
      <section className="overflow-hidden bg-white">
        <Container className="grid items-center gap-10 py-8 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <Breadcrumbs items={crumbs.map((c, i) => (i === crumbs.length - 1 ? { name: c.name } : { name: c.name, href: c.path }))} />
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="max-w-[620px] text-[36px] font-extrabold leading-[1.06] tracking-[-1.2px] sm:text-[50px] sm:tracking-[-1.5px]">{page.headline}</h1>
            <Lead className="max-w-[570px] text-[18px] sm:text-[20px]">{page.sub}</Lead>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={BOOK_ANCHOR} external>{SETUP_CTA}</Button>
              <a href={PHONE_HREF} className="inline-flex items-center px-1 py-2 text-[15px] font-bold text-ink hover:text-brand-700">Or call {PHONE_DISPLAY}</a>
            </div>
            <p className="text-[15px] italic text-muted">Setup help is free. Servienza has a free plan for solo businesses.</p>
            <ul className="flex flex-col gap-2 text-sm text-faint sm:flex-row sm:flex-wrap sm:gap-x-5">
              {['No card needed', 'A real person, not a tutorial', 'A Florida company'].map((t) => (
                <li key={t} className="flex gap-1.5"><Check className="mt-[2px] text-brand-600" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-line bg-ground shadow-float">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={page.heroImage} alt={page.heroAlt} width={1376} height={1032} className="aspect-[4/3] h-full w-full object-cover" />
          </div>
        </Container>
      </section>

      {/* What the setup covers */}
      <section className="border-y border-line bg-ground py-14 sm:py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-3">
            <Eyebrow>{general ? 'Everything the setup covers' : 'What we’ll help you set up'}</Eyebrow>
            <H2>{general ? `${page.items.length} things we set up with you.` : 'What we’ll help you set up.'}</H2>
            <Lead>{general ? 'You don’t import anything or watch a tutorial. Pick what you need; we do it with you on the call.' : 'You don’t import anything or watch a tutorial. We do it with you on the call.'}</Lead>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.items.map((item) => <ItemCard key={item.title} item={item} />)}
          </ul>

          {!general && (
            <>
              <div className="flex max-w-[720px] flex-col gap-3 pt-4">
                <Eyebrow>While we’re at it</Eyebrow>
                <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.6px] sm:text-[32px]">We can set these up for you too.</h2>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SETUP_EXTRAS.map((item) => <ItemCard key={item.title} item={item} />)}
              </ul>
              <p className="text-[15px]">
                <Link href="/setup" className="font-bold text-brand-700 underline underline-offset-2">See everything we cover in the setup →</Link>
              </p>
            </>
          )}
          <TeamNote />
        </Container>
      </section>

      {/* How it works */}
      <section className="py-14 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <Eyebrow>How it works</Eyebrow>
            <H2>Three steps. The first one takes a minute.</H2>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              ['Book a setup call.', `Leave your number or pick a time. ${SETUP_CALL_MINUTES} minutes, ${SUPPORT_HOURS}.`],
              [page.tellUs, 'Your customers, your stops, your prices. Send what you have in any form.'],
              ['We’ll work with you to get your business set up in Servienza.', 'You finish the call with your customers loaded and your next jobs on the schedule.'],
            ].map(([t, b], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-line bg-ground p-5">
                <StepNumber n={i + 1} filled={false} />
                <div>
                  <h3 className="text-lg font-extrabold leading-snug">{t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Booking: the same form and calendar as /book-a-call, on this page */}
      <section id="book" className="scroll-mt-24 border-y border-line bg-white py-14 sm:py-20">
        <Container className="flex flex-wrap items-start gap-12">
          <div className="flex flex-1 basis-[340px] flex-col gap-4">
            <Eyebrow>Ready to get started?</Eyebrow>
            <H2>{SETUP_CTA}</H2>
            <Lead>Leave your name and number and we call you, or pick an open time on our calendar. {SETUP_CALL_MINUTES} minutes with a person who builds Servienza.</Lead>
            <ul className="flex flex-col gap-2.5 text-[15px] text-ink/80">
              {['Free. No card, no obligation.', 'Have your customer list handy, in any form.', 'You leave the call with your account set up.'].map((t) => (
                <li key={t} className="flex gap-2.5"><Check />{t}</li>
              ))}
            </ul>
            <p className="text-[15px] leading-relaxed text-muted">
              Rather just talk? Call <a href={PHONE_HREF} className="whitespace-nowrap font-bold text-ink underline underline-offset-2">{PHONE_DISPLAY}</a>.
            </p>
          </div>
          <div className="w-full flex-1 basis-[460px]">
            {CAL_LINK ? <BookCallChooser demoLabel="Pick a time" defaultTrade={page.trade} submitLabel={SETUP_CTA} /> : <BookCallForm defaultTrade={page.trade} submitLabel={SETUP_CTA} />}
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="flex flex-col gap-4">
            <Eyebrow>Questions before you book</Eyebrow>
            <H2>What people ask first.</H2>
            <div><Button href={BOOK_ANCHOR} external size="md">{SETUP_CTA}</Button></div>
          </div>
          <Faq items={faq} />
        </Container>
      </section>
    </>
  )
}
