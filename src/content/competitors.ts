/**
 * /compare/[slug]. Keep competitor facts here only, with the date and source they were checked
 * against. The page prints `lastChecked`; re-check and bump the date when you touch this file.
 *
 * Servienza's own prices come from plans.ts so the two never drift: the price table on the page
 * works out Servienza's side from `priceRows[].users`.
 *
 * Re-checked on 28 Dec 2026 against each vendor's own pricing page (Jobber's with the team-size
 * selector on "Just me" and on "2–5 people"). Yearly prices are the regular annual rates, not
 * first-year promotional ones.
 *
 * The Jobber and Housecall Pro "AI assistant" rows were checked on 15 Dec 2026 against each vendor's
 * own AI page and were not re-checked on 28 Dec; that date sits in the `sources` label, not in the
 * row. Drop it from the label when you next re-check the row.
 *
 * Wording rules (ad review, 28 Dec 2026): Servienza is for solo operators and growing teams, so no
 * team-size ceilings and no "bigger teams should use X"; never "always cheaper", the answer
 * depends on plan and team size; the switch imports customers and addresses only, and promises no
 * invoice import and no "done in one call".
 *
 * A competitor's cell says what they offer, and nothing else (28 Dec 2026). Never write "not listed
 * on their page", "their page does not say", "check your plan", "check their pricing page" or a
 * "checked on" date inside a cell: it reads as machine-written. If a fact cannot be confirmed on the
 * vendor's own pages, describe the nearest thing they do offer, or leave the claim out. Sources and
 * dates belong in `sources` and `lastChecked` only.
 */
import { AI_FREE_MONTHLY_REQUESTS, FREE_MONTHLY_PAYMENTS } from './plans'

const OUR_AI = `Servienza AI (early access), on both plans: ask about your own data in a chat on the phone and the web, and have it prepare a resend or a follow-up that happens only when you press Confirm. Free and trial accounts get ${AI_FREE_MONTHLY_REQUESTS} requests a month`
const OUR_HELD_BACK = 'Two plans only: Free runs the business; the Team plan adds texting, missed-call capture, routing, the live map and QuickBooks sync'
const OUR_PAYMENTS = `Pay link sent automatically with every invoice (Stripe). Team: no Servienza fee on top of Stripe's rate, unlimited payments. Free: ${FREE_MONTHLY_PAYMENTS} online payments a month with a 1% Servienza fee`
/** The wider setup claim (28 Dec 2026). /setup lists what is covered; keep the two in step. Import is still customers and addresses only. */
const OUR_SETUP = 'We set everything up for you, free: your customers, routes, schedule, prices, checklists, invoices, online payments and booking. You just log in and work'
const OUR_BOOKING = 'On every plan, Free too. You approve each request before it is booked'

/** `muted` is for a cell that holds words instead of a price ("Billed monthly"). */
export type PriceCell = { price: string; plan: string; muted?: boolean }

export type Competitor = {
  slug: string
  name: string
  /** Legal owner for the trademark footnote. */
  owner: string
  website: string
  /** ISO date the numbers were checked. */
  lastChecked: string
  /** Where the numbers came from. The competitor's own pages only. */
  sources: { label: string; url: string }[]
  verdict: string
  /** Page title and description, when the generated ones do not fit (the ad team supplied Skimmer's). */
  metaTitle?: string
  metaDescription?: string
  /**
   * Same team, same billing period. `users` is how many people sign in; `ours` picks the Servienza
   * plan for that row ('free' is the owner-only plan, 'team' is Team plus any extra seats).
   * `yearly` is the per-month cost when billed once a year.
   */
  priceRows: { label: string; users: number; ours: 'free' | 'team'; monthly: PriceCell; yearly: PriceCell }[]
  /** Printed under the price table: what the competitor's figures include. */
  priceNote: string
  /**
   * Wording for the price table when the competitor does not charge per user (Skimmer charges per
   * pool), so each row names something besides a team size. Leave it out for per-user pricing.
   */
  priceWording?: { heading: string; intro: string; rowHead: string; closing: string }
  rows: { label: string; ours: string; theirs: string }[]
  pickUsIf: string[]
  pickThemIf: string[]
  switching: string
  /** What the competitor calls the list to export ("clients", "customers"). */
  exportNoun: string
  exportHint: string
  faq: { q: string; a: string }[]
}

/** What Servienza does between the booking and the payment. Servienza-only claims, so no competitor facts to keep current. */
export const WORKFLOWS: { title: string; body: string }[] = [
  { title: 'Book the work', body: 'Customers pick a service and a time on your website or from a link. You approve each request before it becomes a job.' },
  { title: 'Do the work the same way', body: 'Checklists per job type, with readings, photos, notes and sign-off, so every visit follows your standard.' },
  { title: 'Prove the work', body: 'The customer gets a service report with what was done, the readings and the visit photos. You can resend it any time.' },
  { title: 'Turn loose ends into jobs', body: 'A technician flags a return visit while closing the job. The office sees it in a follow-up list with the reason and the original report.' },
  { title: 'Get paid without chasing', body: 'The invoice goes out with a pay link and reminders follow by themselves. Repeat customers can get one invoice a month.' },
  { title: 'Ask, don’t hunt through menus', body: 'Servienza AI answers from your own data and prepares the next step. Nothing happens until you press Confirm.' },
]

export const COMPETITORS: Competitor[] = [
  {
    slug: 'jobber',
    name: 'Jobber',
    owner: 'Octopusapp Inc.',
    website: 'https://www.getjobber.com',
    lastChecked: '2026-12-28',
    sources: [
      { label: 'getjobber.com/pricing', url: 'https://www.getjobber.com/pricing/' },
      { label: 'getjobber.com/features/jobber-ai (AI row, Dec 15, 2026)', url: 'https://www.getjobber.com/features/jobber-ai/' },
    ],
    verdict:
      'Jobber is a bigger, older product with more add-ons and a large integrations marketplace. Servienza keeps to two plans, puts every paid feature in one of them, and a person sets everything up for you. It works for solo operators and growing teams.',
    priceRows: [
      { label: 'Just you, the basics', users: 1, ours: 'free', monthly: { price: '$49', plan: 'Core' }, yearly: { price: '$29', plan: 'Core' } },
      { label: 'Just you, with QuickBooks sync', users: 1, ours: 'team', monthly: { price: '$139', plan: 'Connect' }, yearly: { price: '$99', plan: 'Connect' } },
      { label: '2 users', users: 2, ours: 'team', monthly: { price: '$199', plan: 'Connect' }, yearly: { price: '$149', plan: 'Connect' } },
      { label: '5 users', users: 5, ours: 'team', monthly: { price: '$199', plan: 'Connect' }, yearly: { price: '$149', plan: 'Connect' } },
    ],
    priceNote: 'For 2 to 5 people, Jobber’s Connect plan includes 5 users. Jobber’s yearly prices are its regular rates, not first-year offers.',
    rows: [
      { label: 'Features held back to upper plans', ours: OUR_HELD_BACK, theirs: 'Yes — automated reminders and QuickBooks sync start on Connect; two-way texting starts on Grow' },
      { label: 'Setup', ours: OUR_SETUP, theirs: 'White glove onboarding sessions on most plans; help articles on the entry plan' },
      { label: 'Online booking', ours: OUR_BOOKING, theirs: 'Included from Core' },
      { label: 'Card payments', ours: OUR_PAYMENTS, theirs: 'Jobber Payments: 2.9% + 30¢ per card payment' },
      { label: 'Missed calls: own number, voicemail-to-text', ours: 'Included on Team', theirs: 'Receptionist add-on, $99/mo' },
      { label: 'One monthly invoice for repeat customers', ours: 'Included — per visit or flat monthly', theirs: 'Batch invoicing' },
      { label: 'QuickBooks Online sync', ours: 'Included on the Team plan; not on Free', theirs: 'From Connect up' },
      { label: 'AI assistant inside the app', ours: OUR_AI, theirs: 'Jobber AI: a chat on web and mobile that answers questions about your business and can draft quotes, plus hands-free voice commands in the mobile app' },
      { label: 'Contract', ours: 'None; cancel in the app; export everything', theirs: 'Cancel anytime on monthly billing; annual plans are paid upfront' },
    ],
    pickUsIf: [
      'You want every paid feature in one plan, not spread over several tiers',
      'You’d rather have a person set everything up for you than figure it out alone',
      'You send customers a report with photos and readings after each visit',
      'You bill repeat customers once a month',
      'Missed calls and slow payments are your real problems',
    ],
    pickThemIf: [
      'You want built-in marketing tools (email campaigns, review requests)',
      'You need a large marketplace of third-party integrations',
      'You want a long track record and a big user community',
      'You want to run the app by voice — Jobber has hands-free voice commands in its mobile app',
    ],
    switching:
      'Export your clients from Jobber (we’ll show you the button) and send us the file. We import your customers and their addresses, and help you get started on a 30-minute setup call. Your history in Jobber stays readable there until you close that account.',
    exportNoun: 'clients',
    exportHint: 'Clients → Export (CSV)',
    faq: [
      { q: 'Is Servienza cheaper than Jobber?', a: 'It depends on your plan and the size of your team. The price table on this page compares the same number of users on the same billing period, with the date we checked. The owner-only Free plan costs nothing.' },
      { q: 'Will my customers notice the switch?', a: 'They’ll get texts and invoices from your business name, as before. The pay link looks different; that’s all.' },
      { q: 'Can I try Servienza while still on Jobber?', a: 'Yes — the 60-day trial needs no card. Run a full month on it and compare.' },
    ],
  },
  {
    slug: 'housecall-pro',
    name: 'Housecall Pro',
    owner: 'Codefied Inc.',
    website: 'https://www.housecallpro.com',
    lastChecked: '2026-12-28',
    sources: [
      { label: 'housecallpro.com/pricing', url: 'https://www.housecallpro.com/pricing/' },
      { label: 'Housecall Pro help — AI Team overview (AI row, Dec 15, 2026)', url: 'https://help.housecallpro.com/en/articles/9311875-ai-team-overview' },
    ],
    verdict:
      'Housecall Pro is a full home-service platform with marketing and customer financing built in. Servienza keeps to two plans, puts QuickBooks sync, texting and routing in one paid plan, and a person sets everything up for you. It works for solo operators and growing teams.',
    priceRows: [
      { label: 'Just you, the basics', users: 1, ours: 'free', monthly: { price: '$79', plan: 'Basic' }, yearly: { price: '$59', plan: 'Basic' } },
      { label: 'Just you, with QuickBooks sync', users: 1, ours: 'team', monthly: { price: '$189', plan: 'Essentials' }, yearly: { price: '$149', plan: 'Essentials' } },
      { label: '2 users', users: 2, ours: 'team', monthly: { price: '$189', plan: 'Essentials' }, yearly: { price: '$149', plan: 'Essentials' } },
      { label: '5 users', users: 5, ours: 'team', monthly: { price: '$189', plan: 'Essentials' }, yearly: { price: '$149', plan: 'Essentials' } },
    ],
    priceNote: 'Housecall Pro’s Basic plan is for 1 user and has no QuickBooks sync; its Essentials plan includes 5 users.',
    rows: [
      { label: 'Features held back to upper plans', ours: OUR_HELD_BACK, theirs: 'Yes — QuickBooks sync starts on Essentials; a dedicated onboarding specialist comes with MAX' },
      { label: 'Setup', ours: OUR_SETUP, theirs: 'Self-serve; dedicated onboarding specialist on MAX' },
      { label: 'Online booking', ours: OUR_BOOKING, theirs: 'Included from Basic' },
      { label: 'Card payments', ours: OUR_PAYMENTS, theirs: 'HCP Payments: card rates from 2.59%; bank payments 1%' },
      { label: 'Missed calls: own number, voicemail-to-text', ours: 'Included on Team', theirs: 'Voice and CSR AI call answering, sold as add-ons' },
      { label: 'One monthly invoice for repeat customers', ours: 'Included — per visit or flat monthly', theirs: 'Recurring service plans on MAX' },
      { label: 'QuickBooks sync', ours: 'QuickBooks Online, on the Team plan; not on Free', theirs: 'QuickBooks Online sync from Essentials up' },
      { label: 'AI assistant inside the app', ours: OUR_AI, theirs: 'AI Team: Analyst, Coach and Help AI in a chat (reports from your data, business advice, setup help), included with the account; Marketing AI writes emails and replies; CSR AI call answering is an optional add-on' },
      { label: 'Contract', ours: 'None; cancel in the app; export everything', theirs: 'No long-term contract' },
    ],
    pickUsIf: [
      'You want QuickBooks sync, texting and routing together in one paid plan',
      'You’d rather a person set everything up for you than work through a help center',
      'You need repeat jobs, checklists, photos and service reports more than marketing automation',
      'You bill repeat customers once a month',
    ],
    pickThemIf: [
      'You want to offer customers financing at checkout',
      'You want built-in marketing (postcards, email, review automation)',
      'You run QuickBooks Desktop rather than Online',
    ],
    switching:
      'Export your customers from Housecall Pro and send us the file. We import your customers and their addresses, and help you get started on a 30-minute setup call. Your old account stays readable until you close it.',
    exportNoun: 'customers',
    exportHint: 'Customers → Export',
    faq: [
      { q: 'Is Servienza cheaper than Housecall Pro?', a: 'It depends on your plan and the size of your team. The price table on this page compares the same number of users on the same billing period, with the date we checked. The owner-only Free plan costs nothing.' },
      { q: 'Does Servienza have online booking?', a: 'Yes, on every plan, Free too. Add a Book now button to your website or share a link; customers pick a service and an open time, and you approve each request before it is booked.' },
      { q: 'Can I try Servienza while still on Housecall Pro?', a: 'Yes — the 60-day trial needs no card.' },
    ],
  },
  {
    slug: 'skimmer',
    name: 'Skimmer',
    owner: 'Skimmer, LLC',
    website: 'https://www.getskimmer.com',
    lastChecked: '2026-12-28',
    sources: [
      { label: 'getskimmer.com/pricing', url: 'https://www.getskimmer.com/pricing' },
      { label: 'Skimmer’s help center', url: 'https://help.getskimmer.com/' },
    ],
    verdict:
      'Skimmer is built only for pool and spa service, with chemical dosing tools, and it charges by the number of pools you service. Servienza charges by the number of people, keeps to two plans, and a person sets everything up for you. It works for solo operators and growing teams.',
    metaTitle: 'Servienza vs Skimmer | Pool Service Software Comparison',
    metaDescription: 'Compare Servienza and Skimmer for pool service: pricing, routes, service reports, QuickBooks, and more. Try Servienza free.',
    // Skimmer: Getting Started $49/mo (49 pools); Scaling Up $98/mo for 49 pools, then $2 a pool, so 100 pools = $98 + 51 × $2 = $200.
    // The last row is one where Skimmer costs less; keep it (never "always cheaper").
    priceRows: [
      { label: 'Just you, up to 49 pools, the basics', users: 1, ours: 'free', monthly: { price: '$49', plan: 'Getting Started' }, yearly: { price: 'Billed monthly', plan: '', muted: true } },
      { label: 'Just you, 100 pools, with route optimization', users: 1, ours: 'team', monthly: { price: '$200', plan: 'Scaling Up' }, yearly: { price: 'Billed monthly', plan: '', muted: true } },
      { label: '2 users, 100 pools', users: 2, ours: 'team', monthly: { price: '$200', plan: 'Scaling Up' }, yearly: { price: 'Billed monthly', plan: '', muted: true } },
      { label: '5 users, 40 pools', users: 5, ours: 'team', monthly: { price: '$98', plan: 'Scaling Up' }, yearly: { price: 'Billed monthly', plan: '', muted: true } },
    ],
    priceNote:
      'Skimmer charges per pool it services, not per user: Getting Started starts at $49 a month, and Scaling Up starts at $98 a month for 49 pools, then $2 for each pool after that. Skimmer includes unlimited technicians.',
    priceWording: {
      heading: 'What each costs for the same team and pools',
      intro: 'Same team, same number of pools.',
      rowHead: 'Your team and pools',
      closing: 'Which one costs less depends on your team size and how many pools you service.',
    },
    rows: [
      { label: 'Readings, photos and a service report', ours: 'Checklists with readings, notes and photos on every visit. The customer gets a service report with all three', theirs: 'Readings, dosages, notes and photos, with a service report emailed to the customer. The LSI and dosing calculator is on Scaling Up' },
      { label: 'Features held back to upper plans', ours: OUR_HELD_BACK, theirs: 'Yes — quotes and estimates, route optimization and job management start on Scaling Up' },
      { label: 'Setup', ours: OUR_SETUP, theirs: 'Onboarding, training and data migration from their customer success team. Live phone support on Scaling Up' },
      { label: 'Online booking', ours: OUR_BOOKING, theirs: 'A lead form for new customers, and a customer portal for invoices and quotes' },
      { label: 'Card payments', ours: OUR_PAYMENTS, theirs: 'Skimmer Billing, run on Stripe: cards, bank payments, Apple Pay and Google Pay, with an optional card surcharge' },
      { label: 'Missed calls: own number, voicemail-to-text', ours: 'Included on Team', theirs: 'AI Phone answers your calls around the clock; add-on, $99/mo' },
      { label: 'One monthly invoice for repeat customers', ours: 'Included — per visit or flat monthly', theirs: 'Recurring invoices created and emailed automatically' },
      { label: 'QuickBooks Online sync', ours: 'Included on the Team plan; not on Free', theirs: 'Available on every tier; QuickBooks Online billing needs an add-on' },
      { label: 'AI assistant inside the app', ours: OUR_AI, theirs: 'AI Phone, a $99/mo add-on: an AI agent that answers calls and saves each lead in Skimmer' },
      { label: 'Contract', ours: 'None; cancel in the app; export everything', theirs: 'Billed monthly; 30-day money-back guarantee' },
      { label: 'Other trades', ours: 'Pool service and any other service work, in the same app', theirs: 'Pool and spa service only' },
    ],
    pickUsIf: [
      'You work alone and want a plan that stays free',
      'You’d rather pay for the people on your team than for every pool you service',
      'You want missed-call capture included in your plan, not sold as an add-on',
      'You do repairs or other service work alongside pool routes',
      'Missed calls and slow payments are your real problems',
    ],
    pickThemIf: [
      'You want an LSI and chemical dosing calculator built in',
      'You have many technicians on a small number of pools — Skimmer doesn’t charge per user',
      'You only do pool and spa service and want software made just for it',
    ],
    switching:
      'Export your customers from Skimmer (we’ll show you where) and send us the file. We import your customers and their addresses, and help you get started on a 30-minute setup call. Your history in Skimmer stays readable there until you close that account.',
    exportNoun: 'customers',
    exportHint: 'we’ll show you where',
    faq: [
      { q: 'Is Servienza cheaper than Skimmer?', a: 'It depends on your team size and how many pools you service. Skimmer charges per pool; Servienza charges per user. The price table on this page compares the same team and the same number of pools, with the date we checked. The owner-only Free plan costs nothing.' },
      { q: 'Can I record pool readings in Servienza?', a: 'Yes. Put the readings you take on a checklist, and your technician fills them in on every visit, along with notes and photos. They appear on the service report the customer gets.' },
      { q: 'Can I try Servienza while still on Skimmer?', a: 'Yes — the 60-day trial needs no card. Run a full month on it and compare.' },
    ],
  },
]

export const COMPETITOR_BY_SLUG: Record<string, Competitor> = Object.fromEntries(COMPETITORS.map((c) => [c.slug, c]))
