/**
 * Brochure landing pages: the page each printed brochure's QR code opens.
 *
 * Rules for the copy here (keep in step with the brochure and src/content/plans.ts):
 *  - Free is for one owner. Staff logins, best-route planning, the live technician map, customer
 *    texts and the missed-call number are Team features: say so wherever they are mentioned.
 *  - No trade-specific modules are claimed. Marine is the general product described for boat work.
 *  - The Spanish and Portuguese text under `i18n` is the approved brochure copy, word for word.
 *    Change it there first, then here.
 */

export type CampaignIcon = 'calendar' | 'clipboard' | 'card' | 'repeat' | 'camera' | 'flag' | 'doc' | 'wrench'

export type CampaignLang = 'es' | 'pt'

export type CampaignTranslation = {
  /** Brochure panel headline. */
  headline: string
  /** Brochure cover line. */
  sub: string
  /** Brochure bullets; a trailing * marks a paid Team feature, explained by `footnote`. */
  bullets: string[]
  footnote: string
}

export type Campaign = {
  slug: string
  name: string
  /** Completes "your next ___ job" in the closing band; empty for the general page. */
  jobNoun: string
  campaign: string
  signupTrade: string
  eyebrow: string
  seoTitle: string
  description: string
  headline: string
  sub: string
  heroImage: string
  heroAlt: string
  /** Portrait photos crop from the top so the head stays in frame. */
  heroFocus?: 'top'
  proof: string
  benefits: { icon: CampaignIcon; title: string; body: string }[]
  steps: { title: string; body: string }[]
  /** Phone screenshot beside the steps. `bezel: true` when the image already carries its own phone frame. */
  phone: { src: string; alt: string; bezel: boolean }
  web: { src: string; alt: string; label: string; title: string; body: string }
  faq: { q: string; a: string }[]
  i18n: Record<CampaignLang, CampaignTranslation>
}

/** Strings shared by every translated page. The setup and plan lines are the brochure's own. */
export const CAMPAIGN_LOCALES: Record<CampaignLang, {
  label: string
  florida: string
  setup: string
  plan: string
  start: string
  call: string
  english: string
  appNote: string
}> = {
  es: {
    label: 'Español',
    florida: 'Una empresa de Florida',
    setup: 'Usa Servienza en tu computadora o teléfono. Una persona te ayudará a configurar tu cuenta.',
    plan: '¿Trabajas por tu cuenta? Empieza con el plan gratis para una persona. Para dar acceso a tu equipo o usar más funciones, elige Team.',
    start: 'Empieza gratis',
    call: 'Llama al',
    english: 'Ver más detalles (en inglés)',
    appNote: 'La aplicación y el registro están en inglés por ahora.',
  },
  pt: {
    label: 'Português',
    florida: 'Uma empresa da Flórida',
    setup: 'Use o Servienza no computador ou no celular. Uma pessoa vai ajudar você a configurar sua conta.',
    plan: 'Trabalha por conta própria? Comece com o plano grátis para uma pessoa. Para dar acesso à equipe ou usar mais recursos, escolha o Team.',
    start: 'Comece grátis',
    call: 'Ligue para',
    english: 'Ver mais detalhes (em inglês)',
    appNote: 'O aplicativo e o cadastro estão em inglês por enquanto.',
  },
}

export const CAMPAIGN_LANGS = Object.keys(CAMPAIGN_LOCALES) as CampaignLang[]

const SCHEDULE_WEB = {
  src: '/screens/web-schedule-timeline.jpg',
  alt: 'Servienza web app schedule board with each person’s jobs for the day',
  label: 'Servienza web app: schedule board',
  title: 'One customer record. Every visit, photo and payment.',
  body: 'The web app keeps your schedule and customer history ready when you are back at a desk.',
}

export const CAMPAIGNS: Record<string, Campaign> = {
  general: {
    slug: 'general',
    name: 'Service businesses',
    jobNoun: '',
    campaign: 'general',
    signupTrade: 'other',
    eyebrow: 'For solo owners and small teams',
    seoTitle: 'Field service software for small service businesses',
    description: 'Scheduling, estimates, invoices and payments for small service businesses. A real person helps you set Servienza up.',
    headline: 'Your jobs, customers and invoices in one place.',
    sub: 'Schedule the work, send estimates, keep notes and photos, and get paid, from your phone or your computer. A real person helps you set it up.',
    heroImage: '/general-hero.jpg',
    heroAlt: 'A service professional in a hard hat and safety vest on a job site',
    proof: 'Built for the people who do the work and run the business.',
    benefits: [
      { icon: 'calendar', title: 'See the day clearly', body: 'One-time jobs and repeat visits on one schedule, with the address, notes and checklist for each stop.' },
      { icon: 'clipboard', title: 'Finish the job on the phone', body: 'Add notes and photos, complete a checklist, send an estimate or invoice, and move on.' },
      { icon: 'card', title: 'Get paid without chasing', body: 'Customers get an invoice with a secure pay link. Reminders go out before and after the due date, and invoices sync to QuickBooks Online.' },
    ],
    steps: [
      { title: 'Set up your work', body: 'We help load your customers, job types and first week so you can start with real work.' },
      { title: 'Work from the phone', body: 'Open today’s stops, follow the checklist, save the photos and mark the job done.' },
      { title: 'Close the loop', body: 'The estimate, invoice, payment link and customer history stay connected.' },
    ],
    phone: { src: '/screens/landing-my-day-phone.png', alt: 'Servienza phone app showing the day’s stops in order', bezel: true },
    web: SCHEDULE_WEB,
    faq: [
      { q: 'Do I need a computer?', a: 'No. The phone app handles the work in the field; the web app is there for anyone helping from a desk.' },
      { q: 'Can you help me set it up?', a: 'Yes. A real person sets up your customers, job types and first schedule with you on a call.' },
      { q: 'Will it fit my trade?', a: 'Servienza is built for pool service, lawn care, cleaning, plumbing, HVAC, electrical, handyman work and other service trades. You set up job types and checklists for the work you do.' },
    ],
    i18n: {
      es: {
        headline: 'Tus trabajos, clientes y facturas en un solo lugar.',
        sub: 'Menos tiempo haciendo papeleo. Tus trabajos, presupuestos y facturas en un solo lugar.',
        bullets: [
          'Programa trabajos puntuales y visitas recurrentes.',
          'Envía presupuestos para que tus clientes los aprueben en línea y, si lo necesitas, paguen un anticipo.',
          'Guarda datos de clientes, notas, fotos y listas de verificación.',
          'Envía facturas y enlaces de pago; envía una factura mensual por las visitas recurrentes.',
          'Planifica mejores rutas, ve a tu equipo en un mapa y envía mensajes a tus clientes.*',
        ],
        footnote: '*La optimización de rutas, la ubicación de técnicos durante el horario de trabajo y los mensajes a clientes son funciones de pago del plan Team.',
      },
      pt: {
        headline: 'Seus serviços, clientes e cobranças em um só lugar.',
        sub: 'Menos tempo com papelada. Seus serviços, orçamentos e cobranças em um só lugar.',
        bullets: [
          'Agende serviços avulsos e visitas recorrentes.',
          'Envie orçamentos para aprovação online e, se precisar, peça um adiantamento.',
          'Guarde dados dos clientes, anotações, fotos e listas de verificação.',
          'Envie cobranças com links de pagamento e uma cobrança mensal pelas visitas recorrentes.',
          'Planeje rotas melhores, veja sua equipe no mapa e envie mensagens aos clientes.*',
        ],
        footnote: '*Otimização de rotas, localização dos técnicos durante o expediente e mensagens aos clientes são recursos pagos do plano Team.',
      },
    },
  },
  'pool-service': {
    slug: 'pool-service',
    name: 'Pool service',
    jobNoun: 'pool',
    campaign: 'poolService',
    signupTrade: 'pool-service',
    eyebrow: 'For pool service and repair',
    seoTitle: 'Pool service software for visits, readings and invoices',
    description: 'Schedule repeat pool visits, log chemical readings, send service reports and estimates, and bill every pool monthly from one phone app.',
    headline: 'Your whole pool route, in your pocket.',
    sub: 'Set repeat visits once, log readings and photos at the equipment pad, send the customer a service report, and bill one clear monthly invoice.',
    heroImage: '/industry_pool.webp',
    heroAlt: 'Pool service professional working beside a swimming pool',
    proof: 'Made for the route you already run, not an office system you drag into the field.',
    benefits: [
      { icon: 'repeat', title: 'Visits that repeat themselves', body: 'Set a pool to weekly, every other week or monthly. The next visit appears without re-entering it.' },
      { icon: 'clipboard', title: 'Readings, and a report for the customer', body: 'Log chlorine, pH, alkalinity, chemicals added, notes and photos. The customer gets a service report after each visit.' },
      { icon: 'wrench', title: 'Repairs in the same place', body: 'Flag a problem for a return visit, send a repair estimate, and add the approved work to the next invoice.' },
    ],
    steps: [
      { title: 'Open the day', body: 'See today’s pools with gate codes and customer notes at each stop.' },
      { title: 'Log the visit', body: 'Complete the pool checklist, add readings and take photos from your phone.' },
      { title: 'Send the bill', body: 'Invoice per visit or once a month, with a secure pay link and automatic reminders.' },
    ],
    phone: { src: '/screens/mobile-checklist.png', alt: 'Servienza phone app: a weekly pool service checklist with pressure, chlorine and pH readings', bezel: false },
    web: SCHEDULE_WEB,
    faq: [
      { q: 'Can I bill a flat monthly rate?', a: 'Yes. Each recurring pool can be priced per visit or as a flat monthly amount, on one monthly invoice.' },
      { q: 'Can I track chemical readings?', a: 'Yes. Build readings into your pool checklist and keep them with the visit history.' },
      { q: 'Can I add repair work?', a: 'Yes. Repairs and filter cleans sit on the same calendar as your recurring visits.' },
      { q: 'Can it put my stops in the best order?', a: 'Yes, on the Team plan. Best-route planning orders the day’s stops by drive time, and the live map shows where each technician is during working hours.' },
    ],
    i18n: {
      es: {
        headline: 'Lleva el control de cada visita. Muestra tu trabajo. Envía la factura.',
        sub: 'Organiza las visitas de servicio, muestra a tus clientes el trabajo realizado y envía facturas mensuales.',
        bullets: [
          'Programa visitas recurrentes a piscinas y asigna trabajos.',
          'Planifica mejores rutas y ve a tu equipo en un mapa.*',
          'Guarda los resultados de las pruebas del agua, listas de verificación, notas y fotos.',
          'Envía al cliente un informe después de cada visita.',
          'Marca los trabajos que requieren otra visita y envía presupuestos de reparación.',
          'Envía una factura mensual por visitas recurrentes y permite que tus clientes paguen en línea.',
        ],
        footnote: '*La optimización de rutas y la ubicación de técnicos durante el horario de trabajo son funciones de pago del plan Team.',
      },
      pt: {
        headline: 'Acompanhe cada visita. Mostre o que foi feito. Envie a cobrança.',
        sub: 'Acompanhe as visitas às piscinas, mostre aos clientes o que foi feito e envie cobranças mensais.',
        bullets: [
          'Agende visitas recorrentes às piscinas e distribua o trabalho.',
          'Planeje rotas melhores e veja sua equipe no mapa.*',
          'Guarde medições da água, listas de verificação, anotações e fotos.',
          'Envie ao cliente um relatório depois de cada visita.',
          'Marque os retornos necessários e envie orçamentos de reparo.',
          'Envie uma cobrança mensal pelas visitas recorrentes e receba pagamentos online.',
        ],
        footnote: '*Otimização de rotas e localização dos técnicos durante o expediente são recursos pagos do plano Team.',
      },
    },
  },
  landscaping: {
    slug: 'landscaping',
    name: 'Lawn & landscaping',
    jobNoun: 'landscaping',
    campaign: 'landscaping',
    signupTrade: 'landscaping',
    eyebrow: 'Lawn, landscaping and outdoor service',
    seoTitle: 'Landscaping software for repeat visits, estimates and invoices',
    description: 'Schedule mowing visits and seasonal work, send estimates and collect payments from one app built for small lawn and landscaping businesses.',
    headline: 'Mow, trim, invoice, done.',
    sub: 'Keep weekly visits, seasonal cleanups and one-time jobs on the same calendar, then send the invoice before you leave the property.',
    heroImage: '/industry_landscaping.webp',
    heroAlt: 'Landscaping professional working on a residential property',
    proof: 'A simpler day for the crew, and fewer loose ends for the owner.',
    benefits: [
      { icon: 'repeat', title: 'Weekly visits that stay on track', body: 'Set weekly or every-other-week visits once. Each stop carries its address, gate notes and checklist.' },
      { icon: 'camera', title: 'Extra work, quoted with photos', body: 'Send an estimate for mulch, cleanups, irrigation repairs or hedge work. The customer approves online and can pay a deposit.' },
      { icon: 'card', title: 'One monthly bill for regulars', body: 'Bill repeat visits on one monthly invoice, per visit or at a flat monthly price, with a secure pay link.' },
    ],
    steps: [
      { title: 'Plan the week', body: 'Repeat visits and one-time jobs sit together, and overlapping jobs are flagged.' },
      { title: 'Work the day', body: 'Open today’s stops with notes, checklists and directions. Before-and-after photos save to the customer.' },
      { title: 'Get paid', body: 'Send the invoice with a secure pay link and see what is paid, open or overdue.' },
    ],
    phone: { src: '/screens/mobile-my-day.png', alt: 'Servienza phone app showing seven stops for the day, five recurring and two one-off', bezel: false },
    web: SCHEDULE_WEB,
    faq: [
      { q: 'Can I charge a flat monthly price?', a: 'Yes. Recurring customers can be billed per visit or on a flat monthly price.' },
      { q: 'Can I do seasonal estimates?', a: 'Yes. Add photos, line items and a deposit request to an estimate the customer approves on their phone.' },
      { q: 'Can my crew use it?', a: 'Yes, on the Team plan. Each technician gets a login and sees their own stops, notes and checklists on the phone. Team also adds best-route planning and the live map.' },
    ],
    i18n: {
      es: {
        headline: 'Organiza las visitas, los clientes y las facturas.',
        sub: 'Organiza las visitas de jardinería, envía presupuestos para trabajos adicionales y factura a tus clientes.',
        bullets: [
          'Programa visitas recurrentes y trabajos puntuales.',
          'Asigna trabajos, planifica mejores rutas y ve a tu equipo en un mapa.*',
          'Guarda datos del cliente, listas de verificación y fotos del antes y después.',
          'Envía presupuestos para trabajos adicionales y cobra anticipos.',
          'Envía facturas y enlaces de pago; envía una factura mensual por las visitas recurrentes.',
        ],
        footnote: '*La optimización de rutas y la ubicación de técnicos durante el horario de trabajo son funciones de pago del plan Team.',
      },
      pt: {
        headline: 'Organize seus clientes, visitas e cobranças.',
        sub: 'Organize as visitas de jardinagem, envie orçamentos para serviços adicionais e cobre seus clientes.',
        bullets: [
          'Agende visitas recorrentes e serviços avulsos.',
          'Distribua o trabalho, planeje rotas melhores e veja sua equipe no mapa.*',
          'Guarde dados dos clientes, listas de verificação e fotos de antes e depois.',
          'Envie orçamentos para serviços adicionais e receba adiantamentos.',
          'Envie cobranças com links de pagamento e uma cobrança mensal pelas visitas recorrentes.',
        ],
        footnote: '*Otimização de rotas e localização dos técnicos durante o expediente são recursos pagos do plano Team.',
      },
    },
  },
  repair: {
    slug: 'repair',
    name: 'Service and repair trades',
    jobNoun: 'repair',
    campaign: 'repair',
    signupTrade: 'handyman',
    eyebrow: 'Plumbing, HVAC, electrical and handyman',
    seoTitle: 'Software for service and repair trades: estimates, scheduling and invoices',
    description: 'Send estimates on site, schedule the job, flag return visits and send the invoice with a pay link. For plumbing, HVAC, electrical and handyman businesses.',
    headline: 'Send an estimate. Schedule the job. Get paid.',
    sub: 'Servienza connects the estimate to the job, the job to the invoice and the invoice to a secure payment link, so you never type the same details twice.',
    heroImage: '/industry_hvac.webp',
    heroAlt: 'Service technician holding a tablet beside a work van',
    proof: 'Less time rebuilding the job on paper. More time doing the repair.',
    benefits: [
      { icon: 'doc', title: 'Estimates from the driveway', body: 'Add photos and line items, send the estimate and let the customer approve and sign on their phone.' },
      { icon: 'card', title: 'Deposits before materials', body: 'Ask for a deposit with the estimate, then carry the approved work straight onto the calendar.' },
      { icon: 'flag', title: 'Return visits that don’t get lost', body: 'Flag work that needs a second visit when you close the job. It stays on a follow-up list until it is scheduled.' },
    ],
    steps: [
      { title: 'Capture the problem', body: 'Save photos, notes and the customer’s address to one record.' },
      { title: 'Send the estimate', body: 'Build a clear price on the phone and collect a deposit if needed.' },
      { title: 'Finish and collect', body: 'Close the job, send the invoice and let the customer pay by card from the link.' },
    ],
    phone: { src: '/screens/customer-approve-estimate.png', alt: 'What the customer sees: an estimate for a pump replacement with a deposit and an approve button', bezel: false },
    web: {
      src: '/screens/web-estimates.jpg',
      alt: 'Servienza web app estimates list showing which estimates are awaiting approval and which are approved',
      label: 'Servienza web app: estimates',
      title: 'Every estimate, and where it stands.',
      body: 'See which estimates are waiting on the customer, which are approved and which already have a deposit paid.',
    },
    faq: [
      { q: 'Can I quote by the hour and by the item?', a: 'Yes. Your price list can hold hourly rates, flat-rate items and materials.' },
      { q: 'Can customers approve estimates online?', a: 'Yes. They can approve and sign on their phone without downloading an app.' },
      { q: 'What about calls I miss while I’m on a job?', a: 'On the Team plan you get a business number. A missed call leaves a voicemail you can read as text, matched to the customer when the number is known.' },
      { q: 'Does it sync with QuickBooks?', a: 'Yes. QuickBooks Online sync is part of the Team plan, and you can try it during the 60-day trial.' },
    ],
    i18n: {
      es: {
        headline: 'Envía el presupuesto. Programa el trabajo. Cobra.',
        sub: 'Envía presupuestos, programa reparaciones y factura a tus clientes, todo en un solo lugar.',
        bullets: [
          'Envía presupuestos para que tus clientes los aprueben en línea y, si lo necesitas, paguen un anticipo.',
          'Programa trabajos y asígnalos a tu equipo.',
          'Guarda datos de clientes, notas, fotos y listas de verificación.',
          'Marca los trabajos que necesitan otra visita.',
          'Envía facturas y enlaces de pago.',
          'Obtén un número para tu negocio, lee la transcripción de los mensajes de voz que dejen en ese número y ve a tu equipo en un mapa.*',
        ],
        footnote: '*El número para el negocio, la transcripción de mensajes de voz y la ubicación de técnicos durante el horario de trabajo son funciones de pago del plan Team.',
      },
      pt: {
        headline: 'Envie o orçamento. Agende o serviço. Receba.',
        sub: 'Envie orçamentos, agende reparos e cobre seus clientes, tudo em um só lugar.',
        bullets: [
          'Envie orçamentos para aprovação online e, se precisar, peça um adiantamento.',
          'Agende serviços e distribua o trabalho para sua equipe.',
          'Guarde dados dos clientes, anotações, fotos e listas de verificação.',
          'Marque os serviços que precisam de uma nova visita.',
          'Envie cobranças com links de pagamento.',
          'Tenha um número para seu negócio, leia a transcrição das mensagens de voz deixadas nesse número e veja sua equipe no mapa.*',
        ],
        footnote: '*O número para o negócio, a transcrição das mensagens de voz e a localização dos técnicos durante o expediente são recursos pagos do plano Team.',
      },
    },
  },
  'boat-service': {
    slug: 'boat-service',
    name: 'Marine service',
    jobNoun: 'boat service',
    campaign: 'boatService',
    signupTrade: 'other',
    eyebrow: 'For boat maintenance, repair and detailing',
    seoTitle: 'Software for boat service businesses: scheduling, estimates and invoices',
    description: 'Schedule boat service visits, keep notes and photos with each customer, and send repair estimates and invoices from the dock.',
    headline: 'Boat service visits, estimates and invoices in one place.',
    sub: 'Schedule dockside visits and recurring maintenance, keep job notes and photos with each customer, send repair estimates for approval, and get paid from a link.',
    heroImage: '/boat-service-hero.jpg',
    heroAlt: 'Boat service professional inspecting an engine and recording notes on a phone',
    proof: 'Built for service work that happens away from a desk.',
    benefits: [
      { icon: 'doc', title: 'Every customer has a history', body: 'Keep the boat, marina and slip details, access notes, photos and past visits on the customer record.' },
      { icon: 'camera', title: 'Estimate the repair at the dock', body: 'Add photos and parts, send an estimate for approval and request a deposit before ordering materials.' },
      { icon: 'card', title: 'Invoice when the work is done', body: 'Send a clear invoice with a secure pay link, or bill recurring maintenance once a month.' },
    ],
    steps: [
      { title: 'Open the day', body: 'See the docks, service calls and customer notes you need before you leave.' },
      { title: 'Document the work', body: 'Complete your checklist and add photos and notes from the phone while you are beside the boat.' },
      { title: 'Close the job', body: 'Send the estimate or invoice, collect payment and flag anything that needs a return visit.' },
    ],
    phone: { src: '/screens/mobile-my-day.png', alt: 'Servienza phone app showing the day’s service stops in order', bezel: false },
    web: SCHEDULE_WEB,
    faq: [
      { q: 'Can I store photos and documents?', a: 'Yes. Photos, service notes, agreements and documents stay with the customer record.' },
      { q: 'Can I charge a deposit for parts?', a: 'Yes. Add a deposit to an estimate before the customer approves the work.' },
      { q: 'Is it made only for marine businesses?', a: 'No. Servienza is software for service businesses in general. You set up your own job types and checklists for the boats you look after.' },
    ],
    i18n: {
      es: {
        headline: 'Ten tus visitas de servicio, presupuestos y facturas en un solo lugar.',
        sub: 'Organiza las visitas de servicio a embarcaciones, los presupuestos de reparación y las facturas en un solo lugar.',
        bullets: [
          'Programa visitas de servicio y mantenimiento recurrente.',
          'Envía presupuestos para que tus clientes los aprueben en línea y, si lo necesitas, paguen un anticipo.',
          'Guarda datos de clientes, notas, listas de verificación y fotos.',
          'Marca los trabajos que necesitan otra visita.',
          'Envía facturas y enlaces de pago; envía una factura mensual por las visitas recurrentes.',
          'Planifica mejores rutas y ve a tu equipo en un mapa.*',
        ],
        footnote: '*La optimización de rutas y la ubicación de técnicos durante el horario de trabajo son funciones de pago del plan Team.',
      },
      pt: {
        headline: 'Mantenha visitas, orçamentos e cobranças em um só lugar.',
        sub: 'Organize as visitas de serviço náutico, os orçamentos de reparo e as cobranças em um só lugar.',
        bullets: [
          'Agende visitas de serviço e manutenção recorrente.',
          'Envie orçamentos para aprovação online e, se precisar, peça um adiantamento.',
          'Guarde dados dos clientes, anotações, listas de verificação e fotos.',
          'Marque os serviços que precisam de uma nova visita.',
          'Envie cobranças com links de pagamento e uma cobrança mensal pelas visitas recorrentes.',
          'Planeje rotas melhores e veja sua equipe no mapa.*',
        ],
        footnote: '*Otimização de rotas e localização dos técnicos durante o expediente são recursos pagos do plano Team.',
      },
    },
  },
}
