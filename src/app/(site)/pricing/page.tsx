import type { Metadata } from 'next'
import Link from 'next/link'
import PricingPlans from '@/components/PricingPlans'
import CtaBand from '@/components/CtaBand'
import { Container, Faq, H2, Lead } from '@/components/ui'
import { AI_FREE_MONTHLY_REQUESTS, ENTERPRISE, EXTRA_SEAT_ANNUAL, EXTRA_SEAT_MONTHLY, FREE, FREE_MONTHLY_PAYMENTS, FREE_PLAN_PAYMENT_FEE_PCT, FREE_PLAN_LIVE, PAID, TRIAL_DAYS, formatPrice } from '@/content/plans'
import { COMPETITORS } from '@/content/competitors'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, pageMetadata, softwareAppJsonLd } from '@/lib/seo'

const PRICE = formatPrice(PAID.monthly)

export const metadata: Metadata = pageMetadata({
  title: `Pricing — ${PRICE}/month for two technicians, ${TRIAL_DAYS}-day free trial`,
  description: `Servienza costs ${PRICE} a month for a business with up to two technicians, with missed-call voicemail-to-text, customer texting, route planning, live tracking and QuickBooks sync included. ${FREE_PLAN_LIVE ? 'A free owner-only plan covers scheduling, estimates and invoicing. ' : ''}${TRIAL_DAYS}-day free trial, no card, no contract.`,
  path: '/pricing',
})

const PRICING_FAQ = [
  { q: 'What counts as a technician?', a: 'Anyone who logs in and works jobs — including you. Customers never need a login, so they don’t count.' },
  { q: 'What is the Enterprise plan?', a: 'A custom package for larger businesses. It includes everything in Team, with the plan sized to your team and usage, higher text and voicemail allowances, dedicated onboarding and team training, a dedicated point of contact with priority support, and integrations or customizations built to your requirements. There is no list price: tell us about your team with the Talk to us button and we come back with a plan and a price.' },
  { q: 'What happens when the trial ends?', a: `After ${TRIAL_DAYS} days you add a card to stay on the Team plan. If you don’t, your account moves to the Free plan — nothing is deleted and you keep working; the texting, missed-call, routing and QuickBooks features switch off until you upgrade. If QuickBooks was connected, the connection and its settings are kept and syncing resumes when you upgrade.` },
  { q: 'I only want the Free plan. Do I still get the trial?', a: `Yes — every account starts with ${TRIAL_DAYS} days of Team so you can see the texting and missed-call features with your own customers. If they aren’t for you, do nothing: you move to Free automatically, with everything you entered intact.` },
  { q: 'What happens if I hit the voicemail transcript limit?', a: 'You get a notice, and that’s all. Voicemails are still recorded and listed, just without the typed-out transcript. The limit resets on the 1st.' },
  { q: `What happens after ${FREE_MONTHLY_PAYMENTS} online payments on the Free plan?`, a: 'Your invoices still go out, but customers can’t pay them online until the 1st of the next month; the invoice page asks them to contact you instead. We tell you before you get there. Only payments your customers complete through Stripe count, for invoices and estimate deposits; cash and checks don’t. The Team plan has no limit on payments.' },
  { q: 'Why limit voicemail transcripts at all?', a: 'Transcription costs us per voicemail. The limit is set well above what a two-person business gets in a normal month; it exists so one unusual month doesn’t change the flat price for everyone.' },
  { q: 'Is the AI assistant included, and what counts as a request?', a: `Yes, on every plan. Servienza AI is a chat inside the phone app and the web app: ask it who owes you money or what a technician has on today, or have it prepare a resend or a follow-up that only happens when you press Confirm. Each message you send it is one request; pressing Confirm does not count. The Free plan includes ${AI_FREE_MONTHLY_REQUESTS} requests a month, reset on the 1st. The same ${AI_FREE_MONTHLY_REQUESTS} applies during the free trial; once you are paying for the Team plan the allowance is higher. It is in early access and is switched on account by account — ask for it on your setup call.` },
  { q: 'Is there a contract?', a: 'No. Pay monthly and cancel any time from the app. Or pay for a year up front at 20% off ($950 instead of $1,188); an annual plan runs to the end of the year you paid for and does not renew if you cancel.' },
  { q: 'Can I switch between monthly and annual?', a: 'Yes, from the billing page in the app. Switching to annual charges the year right away; switching back takes effect when the annual term ends.' },
  { q: 'If I leave, can I take my data?', a: 'Yes — customers, jobs, invoices and payments export to spreadsheets with one click, before or after you cancel.' },
]

const MONEY_QUESTIONS = [
  { q: 'What does it cost to take card payments?', a: `Stripe’s standard card rate, charged by Stripe, on every plan. On the Free plan Servienza also takes ${FREE_PLAN_PAYMENT_FEE_PCT}% of each online payment — deducted from what you receive, never added to your customer’s bill. On Team there is no Servienza fee at all. Cash and check payments are free to record on both.` },
  { q: 'Is there a setup or onboarding fee?', a: 'No. The setup call and moving your customer list in are free.' },
  { q: 'Can I add a third technician?', a: `Yes. Extra technician seats are $${EXTRA_SEAT_MONTHLY}/month each on the Team plan ($${EXTRA_SEAT_ANNUAL}/year on annual billing), added from the billing page whenever you hire.` },
]

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(softwareAppJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd([...MONEY_QUESTIONS, ...PRICING_FAQ])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])) }} />

      <section>
        <Container className="flex flex-col items-center gap-5 pb-8 pt-10 text-center sm:pt-16">
          <h1 className="max-w-[760px] text-[38px] font-extrabold leading-[1.05] tracking-[-1.2px] sm:text-[54px] sm:tracking-[-1.6px]">How much does Servienza cost?</h1>
          <p className="max-w-[780px] text-[17px] font-semibold leading-relaxed sm:text-[19px]">
            Servienza costs <b>{PRICE} a month for up to two technicians</b>, with missed-call voicemail-to-text, customer texting, route planning, live tracking and QuickBooks sync included.
            {FREE_PLAN_LIVE ? (
              <> If it&rsquo;s just you, the <b>Free plan</b> covers scheduling, estimates and invoicing at no cost, forever.</>
            ) : (
              <> A free owner-only plan is coming.</>
            )}{' '}
            Larger businesses get an <b>{ENTERPRISE.name} plan</b>, built and priced around their team.{' '}
            Every new account starts with a <b>{TRIAL_DAYS}-day free trial</b> of the full product — no credit card, no contract.
          </p>
        </Container>
      </section>

      <section>
        <Container className="pb-16 pt-6">
          <PricingPlans headingLevel="h2" />
        </Container>
      </section>

      <section className="border-y border-line bg-white py-16 sm:py-[72px]">
        <Container className="flex flex-col gap-7">
          <div className="flex max-w-[680px] flex-col gap-2.5">
            <H2 className="sm:text-[34px]">What&rsquo;s the difference?</H2>
            <Lead>The {FREE.name} plan runs the business; the {PAID.name} plan adds the things that cost us per use — phone and text — plus routing, the live map and QuickBooks sync. {ENTERPRISE.name} is the same product for a larger business, with the allowances, onboarding, integrations and customizations set for you.</Lead>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[880px] border-collapse text-[15px]">
              <thead>
                <tr className="border-b border-line bg-ground">
                  <th scope="col" className="px-5 py-4 text-left text-[13px] font-extrabold uppercase tracking-[0.8px] text-faint">Included</th>
                  <th scope="col" className="px-5 py-4 text-left font-extrabold">{FREE.name}{FREE_PLAN_LIVE ? '' : ' (coming)'}</th>
                  <th scope="col" className="bg-brand-50 px-5 py-4 text-left font-extrabold text-brand-700">{PAID.name} · {PRICE}/mo</th>
                  <th scope="col" className="px-5 py-4 text-left font-extrabold">{ENTERPRISE.name} · Custom</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Price', 'Free forever', `${PRICE}/mo, or ${formatPrice(PAID.annual ?? 0)}/yr (20% off)`, 'Custom, quoted for your team'],
                  ['People who can log in', '1 (the owner)', `2 technicians · +$${EXTRA_SEAT_MONTHLY}/mo (or $${EXTRA_SEAT_ANNUAL}/yr) each after`, 'Sized to your team'],
                  ['Customers, jobs, estimates, invoices', 'Unlimited', 'Unlimited', 'Unlimited'],
                  ['Online booking on your website or by link', '✓ · confirmed by email', '✓ · confirmed by text or email', '✓ · confirmed by text or email'],
                  ['Phone app + web app', '✓', '✓', '✓'],
                  ['Pay links on invoices (Stripe)', `✓ · ${FREE_MONTHLY_PAYMENTS} online payments/mo · ${FREE_PLAN_PAYMENT_FEE_PCT}% Servienza fee`, '✓ · unlimited · no Servienza fee', '✓ · unlimited · no Servienza fee'],
                  ['Agreements with e-sign, documents', '✓', '✓', '✓'],
                  ['Servienza AI assistant (early access)', `✓ · ${AI_FREE_MONTHLY_REQUESTS} requests/mo`, `✓ · ${AI_FREE_MONTHLY_REQUESTS}/mo during the trial, more once you subscribe`, '✓'],
                  ['Missed calls: your own number, voicemail as text', '—', '✓ · 50 transcripts/mo', '✓ · higher allowance, set for your usage'],
                  ['Customer text messages', '—', '✓', '✓'],
                  ['Best-route planning and drive times', '—', '✓', '✓'],
                  ['Live technician map', '—', '✓', '✓'],
                  ['QuickBooks Online sync', '—', '✓', '✓'],
                  ['Integrations with your other systems', '—', '—', '✓ · built to your requirements'],
                  ['Customizations for your business', '—', '—', '✓ · scoped with you'],
                  ['Setup call and data import', '✓', '✓', '✓ · plus dedicated onboarding and team training'],
                  ['Support', 'Chat', 'Priority chat', 'A dedicated point of contact, priority support'],
                ].map(([f, a, b, c]) => (
                  <tr key={f} className="border-b border-line last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-left font-semibold">{f}</th>
                    <td className="px-5 py-3.5 text-muted">{a}</td>
                    <td className="bg-[#F7FDF9] px-5 py-3.5">{b}</td>
                    <td className="px-5 py-3.5">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-[72px]">
        <Container className="grid gap-5 md:grid-cols-3">
          {MONEY_QUESTIONS.map((m) => (
            <div key={m.q} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-7">
              <h2 className="text-xl font-extrabold">{m.q}</h2>
              <p className="text-[15px] leading-relaxed text-muted">{m.a}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-ink text-ground">
        <Container className="flex flex-wrap items-center justify-between gap-8 py-14 sm:py-16">
          <div className="flex max-w-[640px] flex-col gap-2">
            <h2 className="text-[26px] font-extrabold leading-[1.12] tracking-[-0.6px] sm:text-[30px]">How does that compare with {COMPETITORS.map((c) => c.name).join(', ').replace(/, ([^,]*)$/, ' or $1')}?</h2>
            <p className="text-base leading-relaxed text-[#B4B9C1]">Some charge by plan and user, some by the number of locations you service, and most hold features back to higher tiers. We put the numbers side by side for the same team, with the date we checked them.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {COMPETITORS.map((c, i) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className={`rounded-xl px-5 py-3.5 text-[15px] font-bold ${i === 0 ? 'bg-white text-ink hover:bg-ground' : 'border-[1.5px] border-white/40 text-white hover:bg-white/10'}`}>
                Servienza vs {c.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-[72px]">
        <Container className="flex flex-wrap gap-14">
          <div className="flex-1 basis-[320px]">
            <H2 className="sm:text-[34px]">Pricing questions</H2>
          </div>
          <div className="flex-[2] basis-[560px]">
            <Faq items={PRICING_FAQ} />
          </div>
        </Container>
      </section>

      <CtaBand title={`Try everything free for ${TRIAL_DAYS} days. No card.`} body="Keep the Team plan at the end, or drop to Free. Either way nothing you entered is lost." secondary="Talk to a human" stores={false} />
    </>
  )
}
