/**
 * /compare/[slug]. Keep competitor facts here only, with the date and source they were checked
 * against. The page prints `lastChecked`; re-check and bump the date when you touch this file.
 *
 * Servienza's own prices come from plans.ts so the two never drift: the price table on the page
 * works out Servienza's side from `priceRows[].users`.
 *
 * Re-checked on 28 Dec 2026 against each vendor's own pricing page (Jobber's with the team-size
 * selector on "Just me" and on "2–5 people"). Yearly prices are the regular annual rates, not
 * first-year promotional ones. Claims that could not be re-read on the vendor's page that day were
 * softened to "check your plan" or to a pointer to their pricing page.
 *
 * The "AI assistant" row was checked on 15 Dec 2026 against each vendor's own AI page (listed in
 * `sources`) and was not re-checked on 28 Dec, so it keeps its own date in the text. Drop the
 * in-row date when you next re-check it.
 *
 * Wording rules (ad review, 28 Dec 2026): Servienza is for solo operators and growing teams, so no
 * team-size ceilings and no "bigger teams should use X"; never "always cheaper", the answer
 * depends on plan and team size; the switch imports customers and addresses only, and promises no
 * invoice import and no "done in one call".
 */
import { AI_FREE_MONTHLY_REQUESTS, FREE_MONTHLY_PAYMENTS } from './plans'

const OUR_AI = `Servienza AI (early access), on both plans: ask about your own data in a chat on the phone and the web, and have it prepare a resend or a follow-up that happens only when you press Confirm. Free and trial accounts get ${AI_FREE_MONTHLY_REQUESTS} requests a month`
const OUR_HELD_BACK = 'Two plans only: Free runs the business; the Team plan adds texting, missed-call capture, routing, the live map and QuickBooks sync'
const OUR_PAYMENTS = `Pay link sent automatically with every invoice (Stripe). No Servienza fee on top of Stripe's rate. Free covers ${FREE_MONTHLY_PAYMENTS} online payments a month; Team has no limit`
/** The wider setup claim (28 Dec 2026). /setup lists what is covered; keep the two in step. Import is still customers and addresses only. */
const OUR_SETUP = 'We set everything up for you, free: your customers, routes, schedule, prices, checklists, invoices, online payments and booking. You just log in and work'
const OUR_BOOKING = 'On every plan, Free too. You approve each request before it is booked'

export type PriceCell = { price: string; plan: string }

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
  /**
   * Same team, same billing period. `users` is how many people sign in; `ours` picks the Servienza
   * plan for that row ('free' is the owner-only plan, 'team' is Team plus any extra seats).
   * `yearly` is the per-month cost when billed once a year.
   */
  priceRows: { label: string; users: number; ours: 'free' | 'team'; monthly: PriceCell; yearly: PriceCell }[]
  /** Printed under the price table: what the competitor's figures include. */
  priceNote: string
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
      { label: 'Setup', ours: OUR_SETUP, theirs: 'Self-serve with help articles and onboarding resources' },
      { label: 'Online booking', ours: OUR_BOOKING, theirs: 'Included from Core' },
      { label: 'Card payments', ours: OUR_PAYMENTS, theirs: 'Jobber Payments; processing rates on their pricing page' },
      { label: 'Missed calls: own number, voicemail-to-text', ours: 'Included on Team', theirs: 'Receptionist add-on, $99/mo' },
      { label: 'One monthly invoice for repeat customers', ours: 'Included — per visit or flat monthly', theirs: 'Batch invoicing available; check your plan' },
      { label: 'QuickBooks Online sync', ours: 'Included on the Team plan; not on Free', theirs: 'From Connect up' },
      { label: 'AI assistant inside the app', ours: OUR_AI, theirs: 'Jobber AI: a chat on web and mobile that answers questions about your business and can draft quotes, plus hands-free voice commands in the mobile app. Their AI page does not say which plans include it. Checked Dec 15, 2026' },
      { label: 'Contract', ours: 'None; cancel in the app; export everything', theirs: 'Monthly or annual billing' },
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
      { label: 'Missed calls: own number, voicemail-to-text', ours: 'Included on Team', theirs: 'Voice and call-answering add-ons; check their pricing page' },
      { label: 'One monthly invoice for repeat customers', ours: 'Included — per visit or flat monthly', theirs: 'Recurring service plans available; check your plan' },
      { label: 'QuickBooks sync', ours: 'QuickBooks Online, on the Team plan; not on Free', theirs: 'QuickBooks Online sync from Essentials up' },
      { label: 'AI assistant inside the app', ours: OUR_AI, theirs: 'AI Team: Analyst, Coach and Help AI in a chat (reports from your data, business advice, setup help), included with the account; Marketing AI writes emails and replies; CSR AI call answering is an optional add-on. Their overview does not describe asking the chat to carry out a task such as resending an invoice. Checked Dec 15, 2026' },
      { label: 'Contract', ours: 'None; cancel in the app; export everything', theirs: 'Monthly or annual billing' },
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
]

export const COMPETITOR_BY_SLUG: Record<string, Competitor> = Object.fromEntries(COMPETITORS.map((c) => [c.slug, c]))
