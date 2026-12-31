/**
 * Pricing — the ONLY place prices and limits live. Pages, JSON-LD and llms.txt read from here.
 * Decisions as of 12 Nov 2026 (plan-costing handoff), all confirmed: Free owner-only plan (not built
 * yet — see FREE_PLAN_LIVE), $99/mo for two technicians with every feature, $25/mo per extra seat,
 * 60-day trial, trial that ends unpaid drops to Free. No email ceiling is advertised.
 * QuickBooks sync moved from Free to Team on 25 Dec 2026, and Free got its online payment limit.
 */

export const TRIAL_DAYS = 60

/** Set false to show the Free card as "Coming soon" (no sign-up button, kept out of structured data). True once the backend Free tier is deployed. */
export const FREE_PLAN_LIVE = true

/** Extra technician seat, per month (confirmed 12 Nov 2026). null would hide the number and say "talk to us". */
export const EXTRA_SEAT_MONTHLY: number | null = 25
/** Extra technician seat on annual billing (decided 15 Nov 2026, same 20% off). */
export const EXTRA_SEAT_ANNUAL = 240
/** What the Annual toggle advertises: 950 vs 12 × 99 (1,188). */
export const ANNUAL_SAVING_PCT = 20

/**
 * Servienza AI on the Free plan: messages to the assistant per month (decided 15 Dec 2026). Each
 * message sent counts once; pressing Confirm on a card it prepared does not. Resets on the 1st.
 * The same number applies to an account still in its trial, until its first payment. A paid Team
 * plan advertises no number. Keep this in step with the backend (AssistantQuota).
 */
export const AI_FREE_MONTHLY_REQUESTS = 20

/**
 * Online (Stripe) payments customers can make on the Free plan per month (decided 25 Dec 2026).
 * Team has no limit. Resets on the 1st. Keep this in step with the backend (UsageLimitService).
 */
export const FREE_MONTHLY_PAYMENTS = 30

/**
 * Servienza's fee on each online payment on the Free plan, in percent — taken by Stripe out of what
 * the company receives; the customer pays the same. Team pays none. Keep in step with the backend
 * (StripeService.FREE_PLAN_FEE_PERCENT).
 */
export const FREE_PLAN_PAYMENT_FEE_PCT = 1

export type PlanId = 'free' | 'paid'

export type Plan = {
  id: PlanId
  name: string
  tagline: string
  /** USD per month; 0 = free. */
  monthly: number
  /** USD per year when billed annually (20% off). Absent on Free. */
  annual?: number
  /** Technicians / users included. */
  seats: number
  seatsLabel: string
  featured?: boolean
  /** Headline bullets on the card. */
  includes: string[]
  /** Shown greyed with a lock on the Free card. */
  locked?: string[]
  /** Usage limits, paid plan only. */
  limits?: string[]
  footnote?: string
}

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Just you, running the business from your phone.',
    monthly: 0,
    seats: 1,
    seatsLabel: 'Owner only (1 user)',
    includes: [
      'Unlimited customers',
      'Scheduling and repeat jobs',
      'Online booking: customers pick a time on your website or from a link, and you approve it',
      'Estimates customers approve and sign online',
      'Custom checklists per job type — readings with ideal ranges, photos, sign-off',
      `Invoices with pay links (Stripe): ${FREE_MONTHLY_PAYMENTS} online payments a month, ${FREE_PLAN_PAYMENT_FEE_PCT}% Servienza fee on each (plus Stripe's rate)`,
      'Customer records, agreements and documents — kept forever',
      'Phone app + web app',
      `Servienza AI assistant (early access): ${AI_FREE_MONTHLY_REQUESTS} requests a month`,
    ],
    locked: ['Missed-call number with voicemail as text', 'Customer text messages', 'Best-route planning and drive times', 'Live technician map', 'QuickBooks Online sync'],
    footnote: 'Free forever. Invoices, agreements and estimates are never deleted. Storage of service photos and reports on the Free plan may be limited in future; nothing is removed today.',
  },
  {
    id: 'paid',
    name: 'Team',
    tagline: 'You plus a technician, with the phone and texting features on.',
    monthly: 99,
    annual: 950,
    seats: 2,
    seatsLabel: '2 technicians included',
    featured: true,
    includes: [
      'Everything in Free, with unlimited online payments',
      'Online booking, confirmed to the customer by text or email',
      'Missed-call catcher: your own number, voicemail as text, caller matched to the customer',
      'Customer texts: on the way, job done, invoice and pay links',
      'Best-route planning and drive-time warnings',
      'Live technician map',
      'QuickBooks Online sync: customers and invoices',
      'Servienza AI assistant (early access), with a higher monthly allowance than Free once you subscribe',
      'Priority chat support',
    ],
    limits: ['50 voicemail transcripts a month — voicemails are still recorded and listed after that, just without the transcript'],
    footnote: `Limits reset on the 1st. Hitting one only tells you; nothing is cut off and nothing is upsold.`,
  },
]

/**
 * Enterprise (added 27 Dec 2026): a custom package for larger businesses. No list price and no
 * self-serve sign-up — the card's button opens the call-back form as an Enterprise enquiry. Kept out
 * of PLANS on purpose, so nothing that expects a price (structured-data offers, the billing toggle)
 * has to special-case it.
 */
export const ENTERPRISE = {
  name: 'Enterprise',
  tagline: 'For larger teams with more complex needs.',
  priceLabel: 'Custom pricing',
  seatsLabel: 'Priced for your team size and usage',
  quoteNote: 'We quote after a short call',
  cta: 'Talk to us',
  includes: [
    'A plan tailored to your team size and usage',
    'Higher text and voicemail allowances',
    'Dedicated onboarding and team training',
    'A dedicated point of contact and priority support',
    'Integrations with the other systems you use, built to your requirements',
    'Customizations specific to how your business works',
    'Options for additional support and requirements',
  ],
  footnote: 'Tell us how many technicians you have and what you need connected, and we put a plan and a price together for you.',
}

export const PAID = PLANS[1]
export const FREE = PLANS[0]

export function formatPrice(n: number): string {
  return n === 0 ? '$0' : `$${n.toLocaleString('en-US')}`
}

/** "$80" — the per-month equivalent of the annual price, for the toggle. */
export function annualPerMonth(annual: number): string {
  return `$${Math.round(annual / 12)}`
}
