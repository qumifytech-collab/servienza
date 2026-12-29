/**
 * /compare — the one page that covers every competitor beyond the three detail pages
 * (/compare/jobber, /compare/housecall-pro, /compare/skimmer).
 *
 * The wording rules at the top of competitors.ts apply here too: no team-size ceilings, never
 * "always cheaper", and a competitor's cell says what they offer and nothing else. On top of those:
 *
 * - `theirs` holds only what the vendor's own page (the row's `url`) says. Checked on HUB_LAST_CHECKED.
 *   When you re-check a row, open its `url`; if a claim is no longer there, replace it with the
 *   nearest thing they do offer or drop it. No competitor prices on this page: they change too often
 *   and the three detail pages carry the price tables.
 * - `ours` says what Servienza does. It never says what the competitor lacks.
 * - Payments: pay link with every invoice; cards are not stored, so no "autopay" or "card on file".
 *   A business can connect its own Stripe account or take payments through Servienza without
 *   opening one (PAYMENT_OPTIONS). No fee claim is made on this page.
 * - Setup claim: "we set everything up for you". Import is customers and addresses only.
 */
import { WORKFLOWS } from './competitors'
import { EXTRA_SEAT_MONTHLY, FREE, PAID, TRIAL_DAYS, formatPrice } from './plans'

export const HUB_LAST_CHECKED = '2026-12-28'

export const PAYMENT_OPTIONS = 'Use your own Stripe account, or take card payments through Servienza without opening one.'

/** The six workflow cards from the detail pages, with the two payment paths added to the pay card. */
export const HUB_WORKFLOWS = WORKFLOWS.map((w) => (w.title === 'Get paid without chasing' ? { ...w, body: `${w.body} ${PAYMENT_OPTIONS}` } : w))

export const HUB_JUMPS: { label: string; href: string }[] = [
  { label: 'By what matters most', href: '#glance' },
  { label: 'Jobber, Housecall Pro and other all-in-one tools', href: '#general' },
  { label: 'Pool', href: '#pool' },
  { label: 'Lawn and pest', href: '#lawn' },
  { label: 'Cleaning', href: '#cleaning' },
  { label: 'Other trades', href: '#trades' },
  { label: 'Invoice apps and paper', href: '#light' },
  { label: 'Questions', href: '#faq' },
]

/** "If you mostly need…" table. `tools` is who people compare, not a claim about any of them. */
export const HUB_GLANCE: { need: string; tools: string; ours: string }[] = [
  { need: 'One simple system for the whole business', tools: 'Servienza, Jobber, Housecall Pro, ServiceM8, Kickserv', ours: 'Two plans, every paid feature in one of them, and we set everything up for you.' },
  { need: 'Pool routes and water readings', tools: 'Servienza, Skimmer, Pool Brain, Pool Office Manager, Paythepoolman', ours: 'Routes, readings on checklists with ideal ranges, service reports and billing. No dosing calculator.' },
  { need: 'Lawn and pest routes', tools: 'Servienza, Yardbook, GorillaDesk, Fieldwork, Service Autopilot', ours: 'Repeat visits, best-route planning, photos, estimates and invoices. Application details go on a checklist you design.' },
  { need: 'Online booking', tools: 'Servienza, Housecall Pro, Jobber, Launch27, Vagaro', ours: 'On both plans, Free too. You approve each request. No customer financing and no marketing campaigns.' },
  { need: 'Phone calls and dispatch', tools: 'Workiz, Housecall Pro, Jobber, Servienza', ours: 'Your own business number with voicemail as text, matched to the customer. It is not an answering service.' },
  { need: 'Service reports with photos', tools: 'Servienza, ServiceM8, FieldPulse, Service Fusion', ours: 'The finished checklist, readings, notes and photos become the report your customer receives.' },
  { need: 'Return visits that don’t get lost', tools: 'Servienza, Workiz, Service Fusion, ServiceM8', ours: 'A follow-up list for the office, with the reason, a date, a photo and the original report.' },
  { need: 'Estimates and invoices only', tools: 'Joist, Square Invoices, Servienza Free', ours: 'Free covers estimates, invoices and pay links, and adds scheduling, checklists and customer history.' },
  { need: 'Roofing and large projects', tools: 'JobNimbus, ServiceTitan, FieldPulse', ours: 'Servienza covers the service visits. It does not do measurements, material orders or payroll.' },
]

/** The three competitors with a page of their own. `slug` must exist in COMPETITORS. */
export const HUB_DETAILED: { slug: string; name: string; body: string }[] = [
  { slug: 'jobber', name: 'Jobber', body: 'A bigger, older product with more add-ons and a large integrations marketplace. Servienza keeps to two plans and a person sets everything up for you.' },
  { slug: 'housecall-pro', name: 'Housecall Pro', body: 'A broad home-service platform with add-ons for marketing and call answering. Servienza puts routing, texts, the live map and QuickBooks Online in one Team plan.' },
  { slug: 'skimmer', name: 'Skimmer', body: 'Built for pool companies and priced per pool. Servienza is priced per user and runs pool work alongside your other trades.' },
]

export type HubRow = { name: string; url: string; theirs: string; ours: string; detailSlug?: string }
export type HubGroup = { id: string; title: string; theirsHead: string; oursHead: string; rows: HubRow[] }

export const HUB_GENERAL: HubGroup = {
  id: 'other-general',
  title: 'Other all-in-one tools',
  theirsHead: 'What it is known for',
  oursHead: 'Pick Servienza instead when',
  rows: [
    { name: 'ServiceM8', url: 'https://www.servicem8.com/us/pricing', theirs: 'Plans set by how many jobs you do a month, with a free plan for a solo operator. Online booking, checklists, job photos and video, and accounting sync.', ours: 'You want a price that doesn’t move with your job count, and a follow-up list that turns a technician’s note into a scheduled return visit.' },
    { name: 'Kickserv', url: 'https://help.kickserv.com/article/104-flex-premium-pricing-plans', theirs: 'A low entry price for estimates, jobs and invoices, with card and bank payments and a customer center.', ours: 'Checklists with readings and a photo report for the customer matter most to you.' },
    { name: 'Workiz', url: 'https://www.workiz.com/pricing-plans/', theirs: 'A phone system with AI call answering, sold alongside its plans, for trades such as locksmith, garage door and appliance repair. Online booking with optional checkout, and automations.', ours: 'Your work is repeat visits and proof of what was done, and a voicemail turned into text is enough for missed calls.' },
    { name: 'FieldPulse', url: 'https://www.fieldpulse.com/pricing/', theirs: 'Pricebooks, job costing, customer financing, fleet tracking, and AI that takes calls and web chats.', ours: 'You want to be running this week without building a pricebook first, and an assistant that waits for you to confirm.' },
    { name: 'Service Fusion', url: 'https://www.servicefusion.com/pricing', theirs: 'Scheduling and dispatching with unlimited users on every plan. Progress billing, GPS fleet tracking, a customer portal, and QuickBooks Online and Desktop.', ours: 'You want online booking, readings and photo reports in the same visit, set up for you.' },
    { name: 'ServiceTitan', url: 'https://www.servicetitan.com/pricing', theirs: 'For residential and commercial trade contractors, from one shop to many locations: payroll, reporting, and add-on products for marketing, dispatch and fleet.', ours: 'You want to start on your phone today. For a custom package, ask us about Enterprise.' },
  ],
}

export const HUB_SPECIALISTS: HubGroup[] = [
  {
    id: 'pool',
    title: 'Pool service',
    theirsHead: 'What it specializes in',
    oursHead: 'Where Servienza differs',
    rows: [
      { name: 'Skimmer', url: 'https://www.getskimmer.com/pricing', detailSlug: 'skimmer', theirs: 'Pool routes, water chemistry, service records, reports and billing, priced per pool.', ours: 'Readings go on checklists with ideal ranges. No dosing calculator. Priced per user.' },
      { name: 'Pool Brain', url: 'https://www.poolbrain.com/features/', theirs: 'Chemical use, cost and dosing tracked per customer and technician, custom alerts and automatic billing.', ours: 'You record the readings and the ones out of range are flagged. Servienza does not recommend doses.' },
      { name: 'Pool Office Manager', url: 'https://poolofficemanager.com/pricing', theirs: 'Route optimization, customer profiles with pool details and gate codes, and invoices built from completed visits.', ours: 'The same route and billing steps, and they also work for your repair, cleaning or lawn jobs.' },
      { name: 'Paythepoolman', url: 'https://www.paythepoolman.com/pricing', theirs: 'Invoicing for every customer on the cycle, cards on file and autopay, a bid builder and a customer app.', ours: 'Customers pay from a link on each invoice. Cards are not stored.' },
    ],
  },
  {
    id: 'lawn',
    title: 'Lawn and pest',
    theirsHead: 'What it specializes in',
    oursHead: 'Where Servienza differs',
    rows: [
      { name: 'Yardbook', url: 'https://www.yardbook.com/pages/pricing', theirs: 'Jobs, scheduling, routing and invoices with a free plan. GPS tracking and QuickBooks sync on paid plans.', ours: 'Checklists you design, estimates signed online and a photo report for the customer.' },
      { name: 'GorillaDesk', url: 'https://gorilladesk.com/is-gorilladesk-right-for-you/', theirs: 'Pest, mosquito, termite, wildlife and lawn care: scheduling, FIFRA application records and billing in one system.', ours: 'Application details go on a checklist you design, not a regulatory record.' },
      { name: 'Fieldwork', url: 'https://fieldworkhq.com/pricing/', theirs: 'Scheduling, invoicing, route optimization, chemical tracking and device scanning.', ours: 'Simpler to start with, and it covers your other trades in the same app.' },
      { name: 'Service Autopilot', url: 'https://serviceautopilot.com/lawn-care/software/', theirs: 'Scheduling and invoicing for lawn care, landscaping, snow and cleaning companies, with automations and a client portal.', ours: 'Fewer settings to learn. We build your routes and schedule for you.' },
    ],
  },
  {
    id: 'cleaning',
    title: 'Cleaning',
    theirsHead: 'What it specializes in',
    oursHead: 'Where Servienza differs',
    rows: [
      { name: 'ZenMaid', url: 'https://get.zenmaid.com/pricing', theirs: 'Scheduling for maid services with calendar, dispatch and map views, booking forms, digital checklists, and invoicing with online payments.', ours: 'Covers your other services too, with estimates signed online and a photo report after each visit.' },
      { name: 'Launch27', url: 'https://www.launch27.com/cleaning-service-company-software/', theirs: 'A booking form made for cleaning companies: recurring appointments, automatic reminders and card payments.', ours: 'Booking leads into the visit, the checklist and the invoice. You approve each request first.' },
      { name: 'MaidCentral', url: 'https://maidcentral.com/pricing/', theirs: 'For residential cleaning companies: scheduling and dispatching, payroll reporting and quality scorecards.', ours: 'Less to configure, and a person sets it up for you.' },
    ],
  },
  {
    id: 'trades',
    title: 'Roofing, grooming, beauty, marine and vehicles',
    theirsHead: 'What it specializes in',
    oursHead: 'Where Servienza differs',
    rows: [
      { name: 'JobNimbus', url: 'https://www.jobnimbus.com/product', theirs: 'Roofing contractors: lead tracking, measurements, proposals, material orders, production boards and profit per job.', ours: 'Estimates, scheduling, photos and invoices for service visits. No measurements or material orders.' },
      { name: 'MoeGo', url: 'https://www.moego.pet/mobile-grooming', theirs: 'Mobile grooming: recurring appointments, route optimization, grooming reports and online booking limited to your service areas.', ours: 'One app if you offer more than grooming. Pet details go in customer notes and checklists.' },
      { name: 'Vagaro', url: 'https://www.vagaro.com/pro/beauty-software', theirs: 'Beauty appointments and online booking, payments, and a marketplace where clients look for services.', ours: 'Made for work done at the customer’s home, with routes and travel time between visits.' },
      { name: 'DockWorks', url: 'https://www.dockmaster.com/marine-job-management', theirs: 'Marine job management from DockMaster: vessel records, estimates, technician scheduling, and automated storage and service charges.', ours: 'Boat details go in the customer record and checklists. No vessel database.' },
      { name: 'ResponsiBid', url: 'https://responsibid.com/pressure-washing-software/', theirs: 'Exterior cleaning: instant prices on your website, automatic follow-up, deposits and crew scheduling.', ours: 'Strongest after the sale: the visit, the report and the invoice.' },
      { name: 'Urable', url: 'https://urable.com/vehicle-care/', theirs: 'Auto detailing, tinting and paint protection shops: online booking with deposits, photo and video inspections, routes and payments.', ours: 'Built around repeat visits: a checklist per job type and a service report the customer receives.' },
      { name: 'Mobile Tech RX', url: 'https://www.mobiletechrx.com/plans/', theirs: 'Estimates, invoices, scheduling and before-and-after photos for auto reconditioning, detailing and dent repair.', ours: 'Made for repeat service at a customer’s address, across trades.' },
    ],
  },
]

export const HUB_LIGHT: { name: string; url?: string; body: string }[] = [
  { name: 'Joist', url: 'https://www.joist.com/pricing/', body: 'Estimates, invoices, deposits and payments for contractors. Often all a one-off job needs. Servienza helps once you also want repeat scheduling, customer history and photo reports.' },
  { name: 'Square Invoices', url: 'https://squareup.com/us/en/invoices/pricing', body: 'A quick way to send an estimate or an invoice and take a card. Servienza ties that invoice to the customer, the visit, the checklist and the report.' },
  { name: 'Connecteam', url: 'https://help.connecteam.com/en/articles/6410944-the-small-business-plan', body: 'Employee scheduling, time clock and GPS. It manages your staff. Servienza manages customers, jobs and getting paid.' },
  { name: 'Notebook, calendar and texts', body: 'Free and familiar, and fine for a few jobs a week. Move when you retype the same details, miss calls on a job, forget follow-ups or write invoices at night.' },
]

export const HUB_PICK_US = [
  'You want your phone to be enough to run the day.',
  'You do repeat visits and one-off jobs in the same week.',
  'You want checklists, readings and photos to become a report for the customer.',
  'You want return visits in a list, not in a text thread.',
  'You want invoices and reminders to follow the finished job by themselves.',
  'You want us to set everything up for you.',
  'You want one paid plan with every Team feature in it.',
]

export const HUB_PICK_OTHER = [
  'Marketing campaigns or customer financing is your main need.',
  'You use QuickBooks Desktop, not QuickBooks Online.',
  'You need chemical dosing, pest application logs, or vehicle, vessel or pet records built in.',
  'You run roofing production with measurements and material orders.',
  'You need someone to answer your calls live.',
  'You want customers’ cards stored and charged automatically.',
]

export const HUB_HOW_TO = [
  'How many repeat customers and one-off jobs do you have?',
  'How many people need to sign in?',
  'How do customers ask for work today?',
  'What must a technician record at the job?',
  'Do you send customers a report or photos?',
  'Do you bill per visit, monthly, or both?',
  'Do you need financing, stored cards or call answering?',
  'QuickBooks Online or Desktop?',
]

const seat = EXTRA_SEAT_MONTHLY ? `, and ${formatPrice(EXTRA_SEAT_MONTHLY)} a month for each extra seat` : ''

export const HUB_FAQ: { q: string; a: string }[] = [
  { q: 'Is Servienza only for pool companies?', a: 'No. It is used for pool service, landscaping, cleaning, pest control, HVAC, plumbing, electrical, handyman work, painting, mobile pet grooming and in-home beauty.' },
  { q: 'Can Servienza replace Jobber or Housecall Pro?', a: 'Yes, if you need booking, scheduling, repeat work, checklists, estimates, invoices, payments and QuickBooks Online. They may suit you better if marketing add-ons or a large integrations marketplace come first.' },
  { q: 'Does Servienza plan routes?', a: `Yes, on ${PAID.name}. Best-route planning keeps timed appointments and working hours, and warns you when the drive between two jobs is too tight.` },
  { q: 'Does Servienza answer missed calls?', a: `${PAID.name} gives you a business number. The caller leaves a voicemail, you read it as text, and it is matched to the customer. Nobody answers the call for you.` },
  { q: 'Do I need a Stripe account to take payments?', a: 'No. Connect your own Stripe account, or take card payments through Servienza without opening one. Your customers never need an account.' },
  { q: 'How much does Servienza cost?', a: `${FREE.name} forever for one owner. ${PAID.name} is ${formatPrice(PAID.monthly)} a month for ${PAID.seats} technicians${seat}. The ${TRIAL_DAYS}-day ${PAID.name} trial needs no card.` },
  { q: 'Can I try it while keeping my current software?', a: 'Yes. The trial is long enough to run a full billing cycle. Send us your customer list and we import your customers and their addresses.' },
  { q: 'Does Servienza work with QuickBooks?', a: `With QuickBooks Online, on ${PAID.name}: customers and invoices sync. It does not connect to QuickBooks Desktop.` },
]
