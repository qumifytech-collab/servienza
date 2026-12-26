/**
 * Free-setup pages: /setup (everything the setup call covers) and /setup/<slug> (one per ad, e.g.
 * the Facebook Marketplace listings for pool service and lawn care).
 *
 * Rules for the copy here (keep in step with src/content/plans.ts):
 *  - Setup help is free on both plans. Anything that needs the Team plan carries `team: true`
 *    and is shown with a "Team plan" tag: QuickBooks, technician logins, the missed-call number.
 *  - Payments are pay-by-link through Stripe. The link goes out automatically with the invoice;
 *    cards are not stored and nothing is charged automatically. No "autopay" wording.
 *  - Online booking: the customer asks for a time, the owner approves it.
 */

export type SetupIcon = 'route' | 'calendar' | 'invoice' | 'books' | 'team' | 'card' | 'doc' | 'globe' | 'checklist' | 'phone' | 'people' | 'tag'

export type SetupItem = { icon: SetupIcon; title: string; body: string; team?: boolean }

export type SetupPage = {
  slug: string
  /** Breadcrumb and sitemap name. */
  name: string
  /** Preselects "What kind of work do you do?" on the form; must match a name in src/content/trades.ts. */
  trade: string
  /** Greyed example in the form's business-name box. */
  businessExample: string
  /** Label on the Meta "Lead" event when a setup request from this page is accepted. */
  serviceType: string
  eyebrow: string
  seoTitle: string
  description: string
  headline: string
  sub: string
  heroImage: string
  heroAlt: string
  /** "What we'll help you set up": the cards the ad promises. */
  items: SetupItem[]
  /** Step 2 of "How it works". */
  tellUs: string
}

/** The extras every setup call can cover, shown on each ad page under the trade's own cards. */
export const SETUP_EXTRAS: SetupItem[] = [
  { icon: 'card', title: 'Online payments with Stripe', body: 'We connect Stripe with you. After that a secure pay link goes out with every invoice, automatically, and reminders follow until it is paid.' },
  { icon: 'doc', title: 'Agreement templates', body: 'Send us the agreement you use today. We turn it into a template your customers sign on their phone.' },
  { icon: 'globe', title: 'Online booking on your website', body: 'One line of code adds a Book now button to your site. Customers pick a service and a time; you approve it.' },
  { icon: 'checklist', title: 'Your checklists and service types', body: 'What each kind of visit includes, built your way: readings, photos and sign-off, ready on the phone.' },
  { icon: 'phone', title: 'Missed-call number', body: 'Your own business number. Read or play back the voicemail from a call you missed, already linked to the customer who called.', team: true },
]

/** The full list, for /setup: everything a setup call can cover. */
export const SETUP_ALL: SetupItem[] = [
  { icon: 'people', title: 'Your customers', body: 'Every name, address, gate code and contact, loaded from a spreadsheet, your old app or photos of a notebook.' },
  { icon: 'route', title: 'Your routes', body: 'Each day’s stops mapped and put in the order you drive them.' },
  { icon: 'calendar', title: 'Your schedule', body: 'Repeat visits set once (weekly, every other week, monthly) and one-time jobs on the same calendar.' },
  { icon: 'tag', title: 'Your products and prices', body: 'The services, parts and materials you charge for, with your prices, ready to drop into an estimate or invoice.' },
  { icon: 'checklist', title: 'Your service types and checklists', body: 'What each kind of visit includes, built your way: readings, photos and sign-off, ready on the phone.' },
  { icon: 'invoice', title: 'Your estimates and invoices', body: 'Your logo, terms and tax set up, so the first estimate and invoice go out looking like yours.' },
  { icon: 'card', title: 'Online payments with Stripe', body: 'We connect Stripe with you. After that a secure pay link goes out with every invoice, automatically, and reminders follow until it is paid.' },
  { icon: 'doc', title: 'Agreement templates', body: 'Send us the agreement you use today. We turn it into a template your customers sign on their phone.' },
  { icon: 'globe', title: 'Online booking on your website', body: 'One line of code adds a Book now button to your site. No website? You get a booking link to share. Customers pick a service and a time; you approve it.' },
  { icon: 'books', title: 'QuickBooks Online', body: 'Connected on the call, so your customers and invoices sync and you stop typing them twice.', team: true },
  { icon: 'team', title: 'Your team', body: 'Each technician added with their own login and the app on their phone, seeing only their day.', team: true },
  { icon: 'phone', title: 'Missed-call number', body: 'Your own business number. Read or play back the voicemail from a call you missed, already linked to the customer who called.', team: true },
]

export const SETUP_GENERAL: SetupPage = {
  slug: '',
  name: 'Free setup',
  trade: '',
  businessExample: 'Sunrise Home Services',
  serviceType: 'general',
  eyebrow: 'Free setup, with a real person',
  seoTitle: 'Free setup: everything we set up with you',
  description: 'A real person sets Servienza up with you for free: customers, routes, schedule, prices, checklists, invoices, Stripe pay links, agreements, online booking, QuickBooks and your team.',
  headline: 'Service business? We’ll help you get organized.',
  sub: 'Get your customers, routes, jobs and invoices set up in Servienza, with free, hands-on help from a real person. Here is everything we cover.',
  heroImage: '/general-hero.jpg',
  heroAlt: 'A service professional in a hard hat and safety vest on a job site',
  items: SETUP_ALL,
  tellUs: 'Tell us how you run your business.',
}

export const SETUP_PAGES: SetupPage[] = [
  {
    slug: 'pool-service',
    name: 'Pool service setup',
    trade: 'Pool service',
    businessExample: 'Blue Wave Pools',
    serviceType: 'pool_service',
    eyebrow: 'Free setup for pool service',
    seoTitle: 'Free setup for pool service businesses',
    description: 'Pool service business? A real person sets up your customers, pool route, recurring visits, estimates and invoices in Servienza with you. Setup help is free.',
    headline: 'Pool service business? We’ll help you get organized.',
    sub: 'Get your customers, pool routes, jobs and invoices set up in Servienza, with free, hands-on help from a real person.',
    heroImage: '/industry_pool.webp',
    heroAlt: 'Pool service professional working beside a swimming pool',
    items: [
      { icon: 'route', title: 'Your pool route', body: 'Add your customers, map your stops and organize your route.' },
      { icon: 'calendar', title: 'Your schedule', body: 'Set up recurring pool visits, repairs and other jobs.' },
      { icon: 'invoice', title: 'Your estimates and invoices', body: 'Get ready to send repair estimates and invoice your customers.' },
      { icon: 'books', title: 'QuickBooks', body: 'Use QuickBooks Online? We’ll help you connect it.', team: true },
      { icon: 'team', title: 'Your team', body: 'Have technicians? We’ll help you get them set up too.', team: true },
    ],
    tellUs: 'Tell us how you run your pool business.',
  },
  {
    slug: 'lawn-care',
    name: 'Lawn care and landscaping setup',
    trade: 'Landscaping & lawn care',
    businessExample: 'Green Acres Lawn Care',
    serviceType: 'lawn_care',
    eyebrow: 'Free setup for lawn care and landscaping',
    seoTitle: 'Free setup for lawn care and landscaping businesses',
    description: 'Lawn care or landscaping business? A real person sets up your customers, routes, recurring visits, estimates and invoices in Servienza with you. Setup help is free.',
    headline: 'Lawn care or landscaping business? We’ll help you get organized.',
    sub: 'Get your customers, routes, jobs and invoices set up in Servienza, with free, hands-on help from a real person.',
    heroImage: '/industry_landscaping.webp',
    heroAlt: 'Landscaping professional at work on a lawn',
    items: [
      { icon: 'route', title: 'Your routes', body: 'Add your customers, map your stops and organize your lawn care routes.' },
      { icon: 'calendar', title: 'Your schedule', body: 'Set up recurring lawn visits, cleanups and other landscaping jobs.' },
      { icon: 'invoice', title: 'Your estimates and invoices', body: 'Get ready to send estimates for landscaping work and invoice your customers.' },
      { icon: 'books', title: 'QuickBooks', body: 'Use QuickBooks Online? We’ll help you connect it.', team: true },
      { icon: 'team', title: 'Your team', body: 'Have a crew? We’ll help you get them set up too.', team: true },
    ],
    tellUs: 'Tell us how you run your lawn or landscaping business.',
  },
]

export const SETUP_PAGE_BY_SLUG: Record<string, SetupPage> = Object.fromEntries(SETUP_PAGES.map((p) => [p.slug, p]))
