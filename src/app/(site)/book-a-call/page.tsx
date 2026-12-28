import type { Metadata } from 'next'
import BookCallChooser from '@/components/BookCallChooser'
import BookCallForm from '@/components/BookCallForm'
import { Breadcrumbs, Container, Eyebrow, StepNumber } from '@/components/ui'
import { EXTRA_SEAT_MONTHLY, PAID, formatPrice } from '@/content/plans'
import { CAL_LINK, SIGNUP_URL, SUPPORT_EMAIL, SUPPORT_HOURS, TRIAL_DAYS } from '@/lib/site'
import { breadcrumbJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Book a free setup call',
  description: 'Pick an open time or tell us when to call. A real person sets Servienza up with you in about 30 minutes — we import your customers and prices so you’re running by the end of the call. Free, no card.',
  path: '/book-a-call',
})

const SETUP_STEPS = [
  ['You choose how', 'Request a call: leave your name and number and say when. Or book a demo: pick an open time from our calendar.'],
  ['We talk', `At the time you picked, ${SUPPORT_HOURS}.`],
  ['You’re running', 'Customers imported, prices set, text wording yours. Free trial starts when you say so.'],
]

/** Shown instead when the page is opened from the pricing page's Enterprise "Talk to us" (/book-a-call?plan=enterprise). */
const ENTERPRISE_STEPS = [
  ['Tell us what you need', 'How many technicians you have, what Servienza should connect to, and anything that needs customizing.'],
  ['We talk', `A person who builds Servienza calls you at the time you picked, ${SUPPORT_HOURS}.`],
  ['You get a plan and a price', 'Sized to your team and usage, with onboarding and training for your people.'],
]

export default function BookCallPage({ searchParams }: { searchParams?: { plan?: string | string[] } }) {
  const enterprise = searchParams?.plan === 'enterprise'
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Book a setup call', path: '/book-a-call' }])) }} />
      <section>
        <Container className="flex flex-wrap items-start gap-12 pb-20 pt-10 sm:pt-16">
          <div className="flex flex-1 basis-[380px] flex-col gap-5">
            <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Book a setup call' }]} />
            <Eyebrow>{enterprise ? 'Enterprise' : 'Talk to a human'}</Eyebrow>
            <h1 className="text-[38px] font-extrabold leading-[1.05] tracking-[-1.2px] sm:text-[50px] sm:tracking-[-1.5px]">{enterprise ? <>Tell us about your team. We&rsquo;ll build the plan around it.</> : <>Request a call or book a demo. We&rsquo;ll set it up with you.</>}</h1>
            <p className="text-[17px] leading-relaxed text-muted sm:text-lg">
              {enterprise ? (
                <>Enterprise is for larger businesses that need more than the {PAID.name} plan: higher text and voicemail allowances, dedicated onboarding, and integrations or customizations built to your requirements.</>
              ) : (
                <>Thirty minutes on the phone with a person who builds Servienza. We put your customers and prices in while we talk, and you leave with tomorrow&rsquo;s jobs already in the app.</>
              )}
            </p>
            <ol className="flex flex-col gap-3">
              {(enterprise ? ENTERPRISE_STEPS : SETUP_STEPS).map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <StepNumber n={i + 1} filled={false} />
                  <div>
                    <b className="text-base">{t}</b>
                    <p className="text-[15px] leading-relaxed text-muted">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="rounded-2xl border border-line bg-white p-5 text-[15px] leading-relaxed text-muted">
              {enterprise ? (
                <>
                  Smaller team? The {PAID.name} plan is {formatPrice(PAID.monthly)}/month for two technicians, with extra seats at ${EXTRA_SEAT_MONTHLY}/month each. <a href="/pricing" className="font-bold text-brand-700">See pricing</a>, or email <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-brand-700">{SUPPORT_EMAIL}</a>.
                </>
              ) : (
                <>
                Prefer to poke around first? <a href={SIGNUP_URL} className="font-bold text-brand-700">Start the {TRIAL_DAYS}-day free trial</a> — no card — and book the call whenever. Or email <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-brand-700">{SUPPORT_EMAIL}</a>.
                </>
              )}
            </div>
          </div>
          <div className="w-full flex-1 basis-[460px]">
            {CAL_LINK ? <BookCallChooser enterprise={enterprise} /> : <BookCallForm enterprise={enterprise} />}
          </div>
        </Container>
      </section>
    </>
  )
}
