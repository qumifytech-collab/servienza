import type { Shot } from './features'

/**
 * Feature landing pages (/features/<slug>) — the pages paid ads point at. One per ad theme, so a
 * visitor who clicked "Send the invoice before you leave the driveway" lands on invoicing, not on
 * a homepage that makes them look for it. Same rules as the rest of the site: a question in the
 * buyer's words, a direct answer, then proof.
 *
 * Wording constraints these pages follow (change them here, not in the template):
 *  - Payments are pay-by-link only. No "autopay" or "card on file".
 *  - Customer texts need the Team plan; on Free the invoice goes by email. Say which.
 *  - The owner-only plan is free forever; the Team plan has the trial.
 *
 * The `landing-*` screens are drawn from the app's own code and styling with a made-up cleaning
 * company (Brightside Cleaning Co.), not captured from a device. Swap in real captures by
 * replacing the files under /public/screens/ — same names, same sizes.
 */
export type Landing = {
  slug: string
  /** Short name for breadcrumbs and cross-links. */
  name: string
  eyebrow: string
  seoTitle: string
  description: string
  headline: string
  sub: string
  /** Framed phone image for the hero (transparent PNG with its own bezel). */
  heroPhone: { src: string; alt: string }
  question: string
  answer: string
  benefits: { title: string; body: string }[]
  stepsTitle: string
  steps: { title: string; body: string }[]
  /** `wide` gives a very wide capture (a table) a row to itself so it stays readable. */
  shots: (Shot & { wide?: boolean })[]
  /** Anchor on /features with the full write-up. */
  featureId: string
  faq: { q: string; a: string }[]
  cta: string
}

export const LANDINGS: Landing[] = [
  {
    slug: 'invoicing',
    name: 'Invoicing',
    eyebrow: 'Invoices & payments',
    seoTitle: 'Invoicing app for small service businesses — send from your phone, get paid by link',
    description:
      'Create an invoice on your phone when the job is done, email it with a secure pay link, and see when the customer opens and pays it. Free for owner-operators; no Servienza fee on card payments.',
    headline: 'Send the invoice before you leave the driveway.',
    sub: 'Invoicing for owner-run service businesses. Build it on your phone, send it with a pay link, and see who has opened it, who has paid and who is late.',
    heroPhone: { src: '/screens/landing-invoice-ready-to-send-phone.png', alt: 'Servienza phone app: an approved invoice for a cleaning job with three line items and an Email invoice to customer button' },
    question: 'How do I get paid without chasing anyone?',
    answer:
      'When the job is done, the invoice is ready on your phone. One tap emails it with a secure pay link, powered by Stripe. Your customer pays by card on their own phone and the money goes to your bank. You can see when they opened it, and reminders go out on their own if the due date passes.',
    benefits: [
      { title: 'Invoice from the job site', body: 'The invoice is built from the job you just finished: your prices, your line items. Check it, tap send, and it is with the customer before you have packed up.' },
      { title: 'Paid by link, not by check', body: 'Every invoice carries a pay link. The customer taps it and pays by card. On the Team plan Servienza adds no fee on top of Stripe’s card rate (Free: 1%), and you can still record cash and checks.' },
      { title: 'Know who’s late without a spreadsheet', body: 'Each invoice shows whether it was emailed, opened and paid. Overdue ones are flagged in red, and reminders send themselves before and after the due date.' },
    ],
    stepsTitle: 'From finished job to money in the bank.',
    steps: [
      { title: 'Finish the job', body: 'Mark it done on your phone. The invoice is drafted from what was done.' },
      { title: 'Send it', body: 'Approve and email it in one tap. The pay link goes with it.' },
      { title: 'Get paid', body: 'The customer pays by card from the link. The invoice marks itself paid.' },
    ],
    shots: [
      { label: 'What your customer sees — invoice with a Pay now button', kind: 'web', src: '/screens/landing-customer-pay-page.jpg', alt: 'The invoice page a customer opens from the email: company letterhead, line items, balance due and a Pay $305.00 now button' },
      { label: 'Mobile — the same invoice, paid', kind: 'phone', src: '/screens/landing-invoice-paid.jpg', alt: 'Servienza phone app: the invoice marked Invoice paid, with emailed, viewed and paid markers and the card payment listed' },
      { label: 'Web — invoice list with emailed, viewed and paid markers', kind: 'web', wide: true, src: '/screens/landing-invoice-list.jpg', alt: 'Servienza invoices list: one paid, two sent with one viewed and one not opened, and one overdue in red' },
    ],
    featureId: 'invoices',
    faq: [
      { q: 'Does Servienza take a cut of my payments?', a: 'On the Team plan, no: card payments go through your own Stripe account at Stripe\'s standard rate and Servienza adds nothing. On the Free plan Servienza takes 1% of each online payment, deducted from what you receive; your customer pays the same either way.' },
      { q: 'Can I invoice on the free plan?', a: 'Yes. The owner-only plan is free forever and includes estimates and invoices with pay links, for up to 30 online payments a month. On the free plan invoices go by email; sending them by text as well, and syncing them to QuickBooks, are part of the Team plan.' },
      { q: 'Does it store my customers’ cards?', a: 'No. Customers pay each invoice from its link. Servienza never sees or stores card numbers.' },
      { q: 'What about customers I visit every week?', a: 'Recurring work can go on one invoice a month instead of one per visit, priced per visit or as a flat monthly amount.' },
      { q: 'Does it work with QuickBooks?', a: 'Yes, QuickBooks Online, on the Team plan. Customers and invoices sync over so your bookkeeper sees what you see.' },
    ],
    cta: 'Send your next invoice from the driveway.',
  },
  {
    slug: 'scheduling',
    name: 'Scheduling',
    eyebrow: 'Scheduling',
    seoTitle: 'Scheduling app for cleaning, handyman and home-service businesses — recurring jobs on your phone',
    description:
      'See your whole day on one screen: every stop in order with drive times, recurring jobs that schedule themselves, and warnings before two jobs collide. Free for owner-operators.',
    headline: 'Your whole day on one screen.',
    sub: 'Scheduling for cleaning, handyman and home-service businesses that have outgrown texts and a notebook. Every stop, in order, with the address and the drive in between.',
    heroPhone: { src: '/screens/landing-my-day-phone.png', alt: 'Servienza phone app, My Day: six stops for a cleaning business with drive times between them, two done and one in progress' },
    question: 'How do I schedule jobs and keep my week straight?',
    answer:
      'You put a job on a day and a person; Servienza does the rest. Repeat jobs, every Tuesday or every other week, schedule themselves. Each morning your phone shows the day’s stops in order with the address, the time and the drive to the next one. If two jobs collide, the board warns you before the customer finds out.',
    benefits: [
      { title: 'Recurring jobs that repeat themselves', body: 'Set a weekly, every-other-week or monthly visit once. It appears on the right day from then on, with a pause for when the customer is away.' },
      { title: 'Today at a glance', body: 'My Day lists your stops in order: who, where, when, what kind of job, and how long the drive is. Tap a stop for directions or to call the customer.' },
      { title: 'Room to grow into a crew', body: 'When you take on help, the dispatch board shows every person’s day side by side, and one tap puts a day’s stops in the best driving order. Technician logins are part of the Team plan.' },
    ],
    stepsTitle: 'Set it up once. Open your phone each morning.',
    steps: [
      { title: 'Add your customers', body: 'Type them in, import a spreadsheet, or let us load them for you on the setup call.' },
      { title: 'Put jobs on days', body: 'One-off jobs and repeat visits go on the calendar. Repeats keep going on their own.' },
      { title: 'Work the list', body: 'Start, arrive, done. The day updates as you go, and the office sees it too.' },
    ],
    shots: [
      { label: 'Web — schedule board, timeline view', kind: 'web', src: '/screens/web-schedule-timeline.jpg', alt: 'Servienza schedule board in timeline view showing each technician’s stops for the day, travel time between stops and a flagged conflict' },
      { label: 'Mobile — dispatch board', kind: 'phone', src: '/screens/mobile-dispatch.png', alt: 'Servienza phone app: the dispatch board with each technician’s jobs for the day' },
    ],
    featureId: 'schedule',
    faq: [
      { q: 'Is scheduling included on the free plan?', a: 'Yes. The owner-only plan is free forever and includes scheduling, recurring jobs and My Day. Adding technicians, best-route planning and the live map are part of the Team plan.' },
      { q: 'Can a job repeat every other week?', a: 'Yes: weekly, every other week or monthly, with a pause button for vacations.' },
      { q: 'I’m not good with software. Is it hard to set up?', a: 'We set it up with you on a 30-minute call: your customers, your job types and your first week on the calendar.' },
      { q: 'Does it work on my phone?', a: 'Yes, on iPhone and Android, and in a web browser for the office.' },
    ],
    cta: 'See tomorrow’s jobs on your phone tonight.',
  },
  {
    slug: 'checklists',
    name: 'Checklists',
    eyebrow: 'Job checklists',
    seoTitle: 'Job checklist app for cleaning and service businesses — the same standard on every visit',
    description:
      'Build a checklist for each type of job, tick it off on the phone while you work, and send the customer a service report when you finish. Free for owner-operators.',
    headline: 'Your checklist on every job.',
    sub: 'Write down how the job should be done once. Every visit follows it, on the phone, and the customer gets a report that shows it was.',
    heroPhone: { src: '/screens/landing-checklist-phone.png', alt: 'Servienza phone app: a Standard Clean checklist with Kitchen and Bathrooms sections, items switched on as they are done and a Submit checklist button' },
    question: 'How do I make sure every job is done the same way?',
    answer:
      'You build a checklist for each kind of job: room by room for a clean, readings for a pool, safety checks for a furnace. When the job starts it opens on the phone, and whoever is doing the work ticks each item as they go. Notes and photos stay with the visit, and the customer can be emailed a service report when it is finished.',
    benefits: [
      { title: 'Your steps, in your words', body: 'Make a checklist per job type with sections, yes-or-no items, choices and readings. Change it whenever you learn something; the next visit uses the new version.' },
      { title: 'Nothing skipped', body: 'The checklist is on the job screen, not in someone’s memory. Items are ticked off as they are done, so a missed step is visible before you leave.' },
      { title: 'Proof for the customer', body: 'When the visit is closed, the customer can get a service report by email: what was done, any notes, and the photos you took.' },
    ],
    stepsTitle: 'Write it once. Follow it every visit.',
    steps: [
      { title: 'Build the checklist', body: 'In the web app, add the sections and items for a job type. Start from one of ours if you like.' },
      { title: 'Tick it off on site', body: 'It opens with the job on the phone. Switch items on as you finish them and add a note or photo.' },
      { title: 'Send the report', body: 'Submit the checklist and the customer’s service report is ready to go.' },
    ],
    shots: [
      { label: 'What your customer receives — the service report', kind: 'web', src: '/screens/landing-service-report.jpg', alt: 'A Servienza service report for a cleaning visit: who it was prepared for, the technician, each checklist item marked Yes, and the technician’s notes' },
      { label: 'Web — checklist builder', kind: 'web', src: '/screens/web-checklist-builder.jpg', alt: 'Servienza checklist builder: sections, field types, required flags and version history for a checklist' },
    ],
    featureId: 'field',
    faq: [
      { q: 'Can I have a different checklist for each kind of job?', a: 'Yes. Each job type has its own: a standard clean, a deep clean and a move-out clean can each ask for different things.' },
      { q: 'Do my technicians need training to use it?', a: 'No. The checklist is on the job screen; they tap each item as they finish it.' },
      { q: 'Does the customer see the checklist?', a: 'They see the result. The service report lists what was done, with your notes and photos, on a page with your business name on it.' },
      { q: 'Is it only for cleaning?', a: 'No. Pool readings, HVAC filter changes, pest-control treatments and landscaping visits all work the same way.' },
    ],
    cta: 'Put your checklist on your next job.',
  },
]

export const LANDING_BY_SLUG: Record<string, Landing> = Object.fromEntries(LANDINGS.map((l) => [l.slug, l]))
