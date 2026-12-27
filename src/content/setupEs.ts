/**
 * Spanish text for the free-setup pages (/setup/es, /setup/pool-service/es, /setup/lawn-care/es)
 * and the words both languages share on the page layout.
 *
 * The Spanish follows the printed brochures (src/content/campaigns.ts): informal "tú",
 * "presupuestos" for estimates, "visitas recurrentes", "plan gratis para una persona", "plan Team",
 * "Una empresa de Florida". Wording was revised after a language review on 27 Dec 2026; where the
 * review and the brochures disagreed, the brochure term was kept. The plan and payment
 * rules at the top of src/content/setup.ts apply here too. The app and sign-up are in English,
 * and every Spanish page says so.
 */
import { SETUP_ALL, SETUP_EXTRAS, type SetupItem, type SetupPage } from '@/content/setup'

export type SetupLang = 'en' | 'es'

type SetupPageText = Pick<SetupPage, 'name' | 'eyebrow' | 'seoTitle' | 'description' | 'headline' | 'sub' | 'heroAlt' | 'tellUs' | 'businessExample'> & { items: Omit<SetupItem, 'icon'>[] }

const ES_STRIPE = { title: 'Pagos en línea con Stripe', body: 'Te ayudamos a conectar tu cuenta de Stripe. Después, cada factura sale automáticamente con un enlace de pago seguro, y se envían recordatorios hasta que se pague.' }
const ES_AGREEMENTS = { title: 'Plantillas de contratos', body: 'Envíanos el contrato que usas hoy. Lo convertimos en una plantilla que tus clientes firman desde su teléfono.' }
const ES_CHECKLISTS = { title: 'Tus listas de verificación y tipos de servicio', body: 'Lo que incluye cada tipo de visita, hecho a tu manera: lecturas, fotos y firma, listo en el teléfono.' }
const ES_MISSED_CALLS = { title: 'Número comercial con buzón de voz', body: 'Tu propio número de teléfono comercial. Lee o escucha el mensaje de voz de una llamada que perdiste, ya vinculado al cliente que llamó.', team: true }
const ES_QUICKBOOKS = { title: 'QuickBooks', body: '¿Usas QuickBooks Online? Te ayudamos a conectarlo.', team: true }
const ES_ESTIMATES = 'Tus presupuestos y facturas'

/** Same order as SETUP_EXTRAS in setup.ts; the icons come from there. */
const ES_EXTRAS: Omit<SetupItem, 'icon'>[] = [
  ES_STRIPE,
  ES_AGREEMENTS,
  { title: 'Reservas en línea en tu sitio web', body: 'Una línea de código agrega un botón de reserva a tu sitio. Tus clientes eligen un servicio y una hora; tú lo apruebas.' },
  ES_CHECKLISTS,
  ES_MISSED_CALLS,
]

/** Same order as SETUP_ALL in setup.ts. */
const ES_ALL: Omit<SetupItem, 'icon'>[] = [
  { title: 'Tus clientes', body: 'Importamos los nombres, direcciones, códigos de acceso y datos de contacto desde una hoja de cálculo, tu aplicación anterior o fotos de una libreta.' },
  { title: 'Tus rutas', body: 'Las paradas de cada día ubicadas en el mapa y en el orden en que las recorres.' },
  { title: 'Tu agenda', body: 'Las visitas recurrentes se configuran una sola vez (cada semana, cada dos semanas, cada mes) y los trabajos puntuales van en el mismo calendario.' },
  { title: 'Tus productos y precios', body: 'Los servicios, repuestos y materiales que cobras, con tus precios, listos para agregarlos a un presupuesto o una factura.' },
  ES_CHECKLISTS,
  { title: ES_ESTIMATES, body: 'Tu logotipo, tus condiciones y tus impuestos configurados, para que el primer presupuesto y la primera factura salgan con tu imagen.' },
  ES_STRIPE,
  ES_AGREEMENTS,
  { title: 'Reservas en línea en tu sitio web', body: 'Una línea de código agrega un botón de reserva a tu sitio. ¿No tienes sitio web? Te damos un enlace de reservas para compartir. Tus clientes eligen un servicio y una hora; tú lo apruebas.' },
  { title: 'QuickBooks Online', body: 'Conectamos QuickBooks Online durante la llamada para que tus clientes y facturas se sincronicen y no tengas que ingresar los mismos datos dos veces.', team: true },
  { title: 'Tu equipo', body: 'Configuramos una cuenta individual para cada técnico y lo ayudamos a instalar la aplicación en su teléfono, para que vea solo los trabajos que tiene asignados ese día.', team: true },
  ES_MISSED_CALLS,
]

const ES_GUIDE = 'Una persona de nuestro equipo te guía paso a paso, sin costo.'
const ES_SUB = `Configuramos contigo tus clientes, rutas, trabajos y facturas en Servienza. ${ES_GUIDE}`

/** Keyed by the page's slug; '' is the general page. */
const ES_PAGES: Record<string, SetupPageText> = {
  '': {
    name: 'Configuración gratis',
    eyebrow: 'Configuración gratis, con una persona real',
    seoTitle: 'Configuración gratis: todo lo que configuramos contigo',
    description: 'Una persona real configura Servienza contigo, gratis: clientes, rutas, agenda, precios, listas de verificación, facturas, enlaces de pago con Stripe, contratos, reservas en línea, QuickBooks y tu equipo.',
    headline: '¿Tienes un negocio de servicios? Te ayudamos a organizarte.',
    sub: `${ES_SUB} Esto es todo lo que incluye.`,
    heroAlt: 'Un profesional de servicios con casco y chaleco de seguridad en una obra',
    tellUs: 'Cuéntanos cómo manejas tu negocio.',
    businessExample: 'Servicios Amanecer',
    items: ES_ALL,
  },
  'pool-service': {
    name: 'Configuración para mantenimiento de piscinas',
    eyebrow: 'Configuración gratis para negocios de mantenimiento de piscinas',
    seoTitle: 'Configuración gratis para negocios de mantenimiento de piscinas',
    description: '¿Tienes un negocio de mantenimiento de piscinas? Una persona real configura contigo tus clientes, tu ruta de servicio, las visitas recurrentes, los presupuestos y las facturas en Servienza. La ayuda es gratis.',
    headline: '¿Tienes un negocio de mantenimiento de piscinas? Te ayudamos a organizarte.',
    sub: `Configuramos contigo tus clientes, rutas de servicio, trabajos y facturas en Servienza. ${ES_GUIDE}`,
    heroAlt: 'Profesional de servicio de piscinas trabajando junto a una piscina',
    tellUs: 'Cuéntanos cómo manejas tu negocio de piscinas.',
    businessExample: 'Piscinas Ola Azul',
    items: [
      { title: 'Tu ruta de servicio de piscinas', body: 'Agrega tus clientes, ubica tus paradas en el mapa y organiza tu ruta.' },
      { title: 'Tu agenda', body: 'Programa visitas recurrentes de mantenimiento de piscinas, reparaciones y otros trabajos.' },
      { title: ES_ESTIMATES, body: 'Prepárate para enviar presupuestos de reparación y facturar a tus clientes.' },
      ES_QUICKBOOKS,
      { title: 'Tu equipo', body: '¿Tienes técnicos? También te ayudamos a configurar sus cuentas.', team: true },
    ],
  },
  'lawn-care': {
    name: 'Configuración para jardinería y cuidado del césped',
    eyebrow: 'Configuración gratis para jardinería y cuidado del césped',
    seoTitle: 'Configuración gratis para negocios de jardinería y cuidado del césped',
    description: '¿Tienes un negocio de jardinería o cuidado del césped? Una persona real configura contigo tus clientes, rutas, visitas recurrentes, presupuestos y facturas en Servienza. La ayuda es gratis.',
    headline: '¿Tienes un negocio de jardinería o cuidado del césped? Te ayudamos a organizarte.',
    sub: ES_SUB,
    heroAlt: 'Profesional de jardinería trabajando en un césped',
    tellUs: 'Cuéntanos cómo manejas tu negocio de jardinería o cuidado del césped.',
    businessExample: 'Jardines Verde Vivo',
    items: [
      { title: 'Tus rutas', body: 'Agrega tus clientes, ubica tus paradas en el mapa y organiza tus rutas de jardinería.' },
      { title: 'Tu agenda', body: 'Programa visitas recurrentes para el cuidado del césped, limpiezas de jardines y otros trabajos de jardinería.' },
      { title: ES_ESTIMATES, body: 'Prepárate para enviar presupuestos de jardinería y facturar a tus clientes.' },
      ES_QUICKBOOKS,
      { title: 'Tu equipo', body: '¿Tienes una cuadrilla? También te ayudamos a configurar el acceso de cada integrante.', team: true },
    ],
  },
}

function withIcons(text: Omit<SetupItem, 'icon'>[], source: SetupItem[]): SetupItem[] {
  return text.map((t, i) => ({ ...t, icon: source[i].icon }))
}

/** The page in the asked-for language. English is the page as written in setup.ts. */
export function localizeSetupPage(page: SetupPage, lang: SetupLang): SetupPage {
  if (lang === 'en') return page
  const es = ES_PAGES[page.slug]
  return { ...page, ...es, items: withIcons(es.items, page.items) }
}

export function setupExtras(lang: SetupLang): SetupItem[] {
  return lang === 'en' ? SETUP_EXTRAS : withIcons(ES_EXTRAS, SETUP_EXTRAS)
}

/** Address of a setup page in a language: /setup, /setup/es, /setup/pool-service, /setup/pool-service/es. */
export function setupPath(slug: string, lang: SetupLang): string {
  return `/setup${slug ? `/${slug}` : ''}${lang === 'es' ? '/es' : ''}`
}

type Plan = { monthly: number; seats: number; extraSeat: number | null; trialDays: number; freePayments: number; minutes: number }

export type SetupUi = {
  cta: string
  home: string
  freeSetup: string
  orCall: string
  freeLine: string
  /** Shown under the buttons on the Spanish pages only. */
  appNote?: string
  ticks: string[]
  coverEyebrowGeneral: string
  coverEyebrowTrade: string
  coverTitleGeneral: (n: number) => string
  coverTitleTrade: string
  coverLeadGeneral: string
  coverLeadTrade: string
  extrasEyebrow: string
  extrasTitle: string
  seeAll: string
  teamTag: string
  teamNote: (p: Plan) => string
  seePricing: string
  howEyebrow: string
  howTitle: string
  steps: (tellUs: string, minutes: number, hours: string) => [string, string][]
  /** Support hours as a phrase in this language; English uses SUPPORT_HOURS from site.ts. */
  hours?: string
  bookEyebrow: string
  bookLead: (minutes: number) => string
  bookTicks: string[]
  ratherTalk: string
  faqEyebrow: string
  faqTitle: string
  faq: (p: Plan) => { q: string; a: string }[]
}

export const SETUP_UI: Record<SetupLang, SetupUi> = {
  en: {
    cta: 'Book My Free Setup',
    home: 'Home',
    freeSetup: 'Free setup',
    orCall: 'Or call',
    freeLine: 'Setup help is free. Servienza has a free plan for solo businesses.',
    ticks: ['No card needed', 'A real person, not a tutorial', 'A Florida company'],
    coverEyebrowGeneral: 'Everything the setup covers',
    coverEyebrowTrade: 'What we’ll help you set up',
    coverTitleGeneral: (n) => `${n} things we set up with you.`,
    coverTitleTrade: 'What we’ll help you set up.',
    coverLeadGeneral: 'You don’t import anything or watch a tutorial. Pick what you need; we do it with you on the call.',
    coverLeadTrade: 'You don’t import anything or watch a tutorial. We do it with you on the call.',
    extrasEyebrow: 'While we’re at it',
    extrasTitle: 'We can set these up for you too.',
    seeAll: 'See everything we cover in the setup →',
    teamTag: 'Team plan',
    teamNote: (p) => `Setup help is free on every plan. Items tagged Team plan are part of Team ($${p.monthly} a month, ${p.seats} technicians included). Every new account starts with ${p.trialDays} days of Team, no card needed, so we can set all of it up on your call. If you never add a card you stay on the Free plan and nothing is deleted.`,
    seePricing: 'See pricing',
    howEyebrow: 'How it works',
    howTitle: 'Three steps. The first one takes a minute.',
    steps: (tellUs, minutes, hours) => [
      ['Book a setup call.', `Leave your name and number and say when to call. ${minutes} minutes, ${hours}.`],
      [tellUs, 'Your customers, your stops, your prices. Send what you have in any form.'],
      ['We’ll work with you to get your business set up in Servienza.', 'You finish the call with your customers loaded and your next jobs on the schedule.'],
    ],
    bookEyebrow: 'Ready to get started?',
    bookLead: (minutes) => `Leave your name and number, tell us the best time, and we call you. ${minutes} minutes with a person who builds Servienza.`,
    bookTicks: ['Free. No card, no obligation.', 'Have your customer list handy, in any form.', 'You leave the call with your account set up.'],
    ratherTalk: 'Rather just talk? Call',
    faqEyebrow: 'Questions before you book',
    faqTitle: 'What people ask first.',
    faq: (p) => [
      { q: 'Is the setup really free?', a: `Yes. A real person sets Servienza up with you on a ${p.minutes}-minute call, at no charge and with no card. Servienza itself has a Free plan for one owner, and a Team plan at $${p.monthly} a month if you have technicians.` },
      { q: 'What do I need for the call?', a: 'Whatever you have today: a customer list in any form (a spreadsheet, an export from another app, or photos of a notebook), your prices, and the agreement you use if you have one. We load it while we talk.' },
      { q: 'How do my customers pay?', a: `We connect your Stripe account with you. Each invoice then goes out with a secure pay link, automatically, and reminders follow before and after the due date. The customer pays by card from the link; their card is not stored and nothing is charged without them. The Free plan includes ${p.freePayments} online payments a month and Team has no limit. Standard card-processing fees apply.` },
      { q: 'How does online booking get onto my website?', a: 'We give you one line of code to paste into your site, or send it to whoever looks after the site. It adds a Book now button. Customers pick a service, a day and an arrival window from the times you have open, and nothing is booked until you approve it. No website? You get a booking link to share instead.' },
      { q: 'What is free, and what needs the Team plan?', a: `The Free plan is for one owner: customers, scheduling and repeat visits, online booking, estimates, checklists, agreements and invoices with pay links. Team is $${p.monthly} a month with ${p.seats} technicians included${p.extraSeat ? ` ($${p.extraSeat} for each extra)` : ''} and adds technician logins, QuickBooks Online sync, your own business number with missed-call voicemail as text, customer texts, best-route planning and the live technician map. Every new account starts with ${p.trialDays} days of Team.` },
    ],
  },
  es: {
    cta: 'Agendar mi configuración gratis',
    home: 'Inicio',
    freeSetup: 'Configuración gratis',
    orCall: 'O llama al',
    freeLine: 'La ayuda para configurar tu cuenta es gratis. Servienza tiene un plan gratis para quienes trabajan por su cuenta.',
    appNote: 'La aplicación y el registro están en inglés por ahora.',
    ticks: ['Sin tarjeta', 'Una persona real, no un tutorial', 'Una empresa de Florida'],
    coverEyebrowGeneral: 'Todo lo que incluye la configuración',
    coverEyebrowTrade: 'Lo que te ayudamos a configurar',
    coverTitleGeneral: (n) => `${n} cosas que configuramos contigo.`,
    coverTitleTrade: 'Lo que te ayudamos a configurar.',
    coverLeadGeneral: 'No tienes que importar nada ni ver un tutorial. Elige lo que necesitas y lo hacemos contigo en la llamada.',
    coverLeadTrade: 'No tienes que importar nada ni ver un tutorial. Lo hacemos contigo en la llamada.',
    extrasEyebrow: 'También te ayudamos con',
    extrasTitle: 'Otras cosas que configuramos contigo.',
    seeAll: 'Mira todo lo que incluye la configuración →',
    teamTag: 'Plan Team',
    teamNote: (p) => `La ayuda para configurar tu cuenta es gratis en todos los planes. Lo marcado como Plan Team forma parte de Team ($${p.monthly} al mes, con ${p.seats} técnicos incluidos). Toda cuenta nueva empieza con ${p.trialDays} días de Team, sin tarjeta, así que podemos configurarlo todo en tu llamada. Si no agregas una tarjeta, te quedas en el plan gratis y no se borra nada.`,
    seePricing: 'Ver precios (en inglés)',
    howEyebrow: 'Cómo funciona',
    howTitle: 'Tres pasos. El primero toma un minuto.',
    hours: 'de lunes a viernes, de 8 a. m. a 6 p. m., hora del este',
    steps: (tellUs, minutes, hours) => [
      ['Agenda una llamada de configuración.', `Deja tu nombre y tu número y dinos cuándo llamarte. ${minutes} minutos, ${hours}.`],
      [tellUs, 'Tus clientes, tus paradas, tus precios. Envíanos lo que tengas, en cualquier formato.'],
      ['Trabajamos contigo para dejar tu negocio configurado en Servienza.', 'Terminas la llamada con tus clientes cargados y tus próximos trabajos en la agenda.'],
    ],
    bookEyebrow: '¿Empezamos?',
    bookLead: (minutes) => `Deja tu nombre y tu número, dinos a qué hora te conviene y te llamamos. ${minutes} minutos con una persona del equipo que crea Servienza.`,
    bookTicks: ['Gratis. Sin tarjeta y sin compromiso.', 'Ten a mano tu lista de clientes, en cualquier formato.', 'Terminas la llamada con tu cuenta configurada.'],
    ratherTalk: '¿Prefieres hablar? Llama al',
    faqEyebrow: 'Antes de agendar',
    faqTitle: 'Preguntas frecuentes',
    faq: (p) => [
      { q: '¿La configuración es realmente gratis?', a: `Sí. Una persona real configura Servienza contigo en una llamada de ${p.minutes} minutos, sin costo y sin tarjeta. Servienza tiene un plan gratis para una persona y el plan Team, de $${p.monthly} al mes, si tienes técnicos.` },
      { q: '¿Qué necesito para la llamada?', a: 'Lo que tengas hoy: tu lista de clientes en cualquier formato (una hoja de cálculo, un archivo exportado de otra aplicación o fotos de una libreta), tus precios y el contrato que usas, si tienes uno. Lo cargamos mientras hablamos.' },
      { q: '¿Cómo pagan mis clientes?', a: `Te ayudamos a conectar tu cuenta de Stripe. Después, cada factura sale automáticamente con un enlace de pago seguro, y se envían recordatorios antes y después de la fecha de vencimiento. El cliente paga con tarjeta desde el enlace; su tarjeta no se guarda y no se le cobra nada sin que él lo decida. El plan gratis incluye ${p.freePayments} pagos en línea al mes y Team no tiene límite. Se aplican las comisiones habituales por procesar tarjetas.` },
      { q: '¿Cómo agrego las reservas en línea a mi sitio web?', a: 'Te damos una línea de código para pegar en tu sitio, o se la enviamos a quien lo administre. Agrega un botón de reserva. Tus clientes eligen un servicio, un día y una franja horaria de llegada entre las que tienes disponibles, y nada queda reservado hasta que tú lo apruebas. ¿No tienes sitio web? Te damos un enlace de reservas para compartir.' },
      { q: '¿Qué es gratis y para qué necesito el plan Team?', a: `El plan gratis es para una persona: clientes, programación y visitas recurrentes, reservas en línea, presupuestos, listas de verificación, contratos y facturas con enlaces de pago. Team cuesta $${p.monthly} al mes con ${p.seats} técnicos incluidos${p.extraSeat ? ` ($${p.extraSeat} por cada técnico adicional)` : ''} y agrega acceso para tus técnicos, sincronización con QuickBooks Online, un número para tu negocio con los mensajes de voz de las llamadas perdidas convertidos en texto, mensajes de texto a clientes, planificación de la mejor ruta y el mapa de técnicos en vivo. Toda cuenta nueva empieza con ${p.trialDays} días de Team.` },
    ],
  },
}

// Guard: the Spanish lists must line up with the English ones, item for item.
if (ES_EXTRAS.length !== SETUP_EXTRAS.length || ES_ALL.length !== SETUP_ALL.length) {
  throw new Error('setupEs.ts: Spanish setup lists are out of step with setup.ts')
}
