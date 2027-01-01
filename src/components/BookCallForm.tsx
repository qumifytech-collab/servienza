'use client'

import { useRef, useState } from 'react'
import { TRADES } from '@/content/trades'
import { SUPPORT_EMAIL, SUPPORT_HOURS } from '@/lib/site'
import { metaTrack } from '@/lib/metaPixel'
import { gtmEvent } from '@/lib/googleTag'
import { posthogEvent } from '@/lib/posthog'

type Status = 'idle' | 'sending' | 'done' | 'error'
type FormLang = 'en' | 'es'

/**
 * Choices are sent to the server by their English value in both languages, so the Setup calls
 * worklist reads the same whichever page the request came from. Only the label is translated.
 */
const TIMES = ['Morning (8–11am)', 'Midday (11am–2pm)', 'Afternoon (2–6pm)', 'Any time — just call']
const SIZES = ['Just me', '2–3 people', '4–10 people', 'More than 10']
const OTHER_TRADE = 'Something else'

const ES_LABELS: Record<string, string> = {
  'Morning (8–11am)': 'Mañana (8–11 a. m.)',
  'Midday (11am–2pm)': 'Mediodía (11 a. m.–2 p. m.)',
  'Afternoon (2–6pm)': 'Tarde (2–6 p. m.)',
  'Any time — just call': 'A cualquier hora',
  'Just me': 'Solo yo',
  '2–3 people': '2–3 personas',
  '4–10 people': '4–10 personas',
  'More than 10': 'Más de 10',
  'Pool service': 'Servicio de piscinas',
  'Landscaping & lawn care': 'Jardinería y cuidado del césped',
  'Pet grooming': 'Peluquería de mascotas',
  Handyman: 'Mantenimiento y reparaciones',
  HVAC: 'Calefacción, ventilación y aire acondicionado (HVAC)',
  Plumbing: 'Plomería',
  Cleaning: 'Limpieza',
  'Pest control': 'Control de plagas',
  Electrical: 'Electricidad',
  Painting: 'Pintura',
  'In-home beauty': 'Belleza a domicilio',
  'Something else': 'Otro',
}

const T = {
  en: {
    hours: SUPPORT_HOURS,
    name: 'Your name', namePh: 'Maria Alvarez',
    business: 'Business name', optional: 'Optional',
    phone: 'Phone', phoneHint: 'We call this number',
    email: 'Email', emailPh: 'you@example.com', emailHint: 'Optional — for the confirmation',
    trade: 'What kind of work do you do?', teamSize: 'How many people, including you?', choose: 'Choose one…',
    bestTime: 'Best time to call', timeNote: 'Times are Eastern. Tell us your time zone in the note if it’s different.',
    tool: 'What do you use today?', toolPh: 'Paper and texts, a spreadsheet, Jobber, Housecall Pro…', toolHint: 'Optional — helps us bring your customers over',
    note: 'Anything you want us to know?', notePh: "e.g. I have about 60 weekly customers and I'm tired of chasing invoices.",
    sending: 'Sending…', submit: 'Request my setup call',
    fine: 'Free, no card, no obligation. We only use this to call you back — see our', privacy: 'privacy policy',
    doneTitle: (n: string) => `Got it${n ? `, ${n}` : ''}. We’ll call you.`,
    doneBody: (hours: string) => `A real person will call at the time you picked — usually the same or next business day (${hours}). If you’d rather not wait, hit the chat bubble or email`,
    doneTip: 'Have your customer list handy (any format — spreadsheet, old app export, photos of a notebook). We’ll load it during the call.',
    wrong: 'Something went wrong.', alsoEmail: 'You can also email',
    errors: {} as Record<string, string>,
  },
  es: {
    hours: 'de lunes a viernes, de 8 a. m. a 6 p. m., hora del este',
    name: 'Tu nombre', namePh: 'María Álvarez',
    business: 'Nombre del negocio', optional: 'Opcional',
    phone: 'Teléfono', phoneHint: 'Te llamamos a este número',
    email: 'Correo electrónico', emailPh: 'tu@ejemplo.com', emailHint: 'Opcional: para la confirmación',
    trade: '¿Qué tipo de trabajo haces?', teamSize: '¿Cuántas personas son, contándote a ti?', choose: 'Elige una opción…',
    bestTime: 'Mejor hora para llamarte', timeNote: 'Los horarios son en hora del este. Si tu zona horaria es otra, dínoslo en la nota.',
    tool: '¿Qué usas hoy?', toolPh: 'Papel y mensajes, una hoja de cálculo, Jobber, Housecall Pro…', toolHint: 'Opcional: nos ayuda a importar los datos de tus clientes',
    note: '¿Algo que quieras que sepamos?', notePh: 'Por ejemplo, tengo unos 60 clientes semanales y estoy cansado de tener que recordarles que me paguen.',
    sending: 'Enviando…', submit: 'Solicitar mi llamada',
    fine: 'Gratis, sin tarjeta y sin compromiso. Solo usamos estos datos para devolverte la llamada. Consulta nuestra', privacy: 'política de privacidad (en inglés)',
    doneTitle: (n: string) => `Listo${n ? `, ${n}` : ''}. Te llamaremos.`,
    doneBody: (hours: string) => `Una persona real te llamará a la hora que elegiste, normalmente el mismo día hábil o el siguiente (${hours}). Si prefieres no esperar, abre el chat o escribe a`,
    doneTip: 'Ten a mano tu lista de clientes (en cualquier formato: una hoja de cálculo, un archivo de otra aplicación, fotos de una libreta). La cargamos durante la llamada.',
    wrong: 'Algo salió mal.', alsoEmail: 'También puedes escribir a',
    // The server answers in English; these are its two validation messages.
    errors: {
      'Name and phone are required.': 'Necesitamos tu nombre y tu teléfono.',
      'That email address does not look right.': 'Ese correo electrónico no parece correcto.',
    } as Record<string, string>,
  },
}

/**
 * `defaultTrade` preselects the kind of work (a name from src/content/trades.ts) on pages written
 * for one trade; `submitLabel` lets a page keep its own call to action on the button;
 * `businessExample` is the greyed example in the business-name box, so it fits the trade.
 * `serviceType` labels the Meta "Lead" event sent once the request is accepted, so ads can
 * tell the setup pages apart (e.g. pool_service). It is a page label, never anything typed here.
 * `lang` shows the form in Spanish on the Spanish setup pages.
 * `enterprise` turns it into the Enterprise enquiry (opened from the pricing page's "Talk to us"): it asks
 * for the number of technicians and what needs connecting or customizing. Both answers travel inside the
 * note, marked "[Enterprise enquiry]", so the Setup calls worklist shows them with no backend change.
 */
export default function BookCallForm({ defaultTrade = '', submitLabel, businessExample = 'Blue Wave Pools', serviceType, lang = 'en', enterprise = false }: { defaultTrade?: string; submitLabel?: string; businessExample?: string; serviceType?: string; lang?: FormLang; enterprise?: boolean } = {}) {
  const t = T[lang]
  const label = (v: string) => (lang === 'es' ? ES_LABELS[v] ?? v : v)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string>('')
  const [firstName, setFirstName] = useState('')
  // Set once the visitor has touched the form, so the start is reported once per page view.
  const startedRef = useRef(false)
  function onFormStart() {
    if (startedRef.current) return
    startedRef.current = true
    // Which form, never what was typed in it.
    posthogEvent('servienza_setup_form_started', { form: enterprise ? 'enterprise_enquiry' : 'setup_call' })
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    data.page = typeof window !== 'undefined' ? window.location.href : ''
    // Tells whoever makes the call that the request came from the Spanish page.
    if (lang === 'es') data.note = `[Spanish page] ${data.note ?? ''}`.trim()
    if (enterprise) {
      const techs = (data.techCount ?? '').trim()
      const needs = (data.needs ?? '').trim()
      data.note = ['[Enterprise enquiry]', techs && `Technicians: ${techs}.`, needs && `Needs connected or customized: ${needs}`, (data.note ?? '').trim()].filter(Boolean).join(' ')
      delete data.techCount
      delete data.needs
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/book-call', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) throw new Error(json.error || t.wrong)
      setFirstName(data.name.split(' ')[0])
      // If the chat is on the page, make the visitor known to it so a follow-up chat is seamless.
      try {
        const crisp = (window as unknown as { $crisp?: unknown[][] }).$crisp
        if (crisp) {
          if (data.email) crisp.push(['set', 'user:email', [data.email]])
          crisp.push(['set', 'user:nickname', [data.name]])
          if (data.phone) crisp.push(['set', 'user:phone', [data.phone]])
        }
      } catch {}
      // Counted for ads only here: the server has accepted the request. Not on a click or a failed send.
      metaTrack('Lead', enterprise ? { service_type: 'enterprise' } : serviceType ? { service_type: serviceType } : undefined)
      // Same moment for Google: one event, name only, on every page that carries this form.
      gtmEvent('servienza_setup_request_success')
      // And for our own analytics, with the same non-personal label Meta gets.
      posthogEvent('servienza_setup_request_success', enterprise ? { service_type: 'enterprise' } : serviceType ? { service_type: serviceType } : undefined)
      setStatus('done')
      form.reset()
    } catch (err) {
      const message = err instanceof Error ? err.message : t.wrong
      setError(t.errors[message] ?? (lang === 'es' ? t.wrong : message))
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col gap-4 rounded-[20px] border border-brand-200 bg-brand-50 p-7 sm:p-8" role="status" aria-live="polite">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
        </span>
        <h2 className="ph-mask text-2xl font-extrabold text-brand-800">{t.doneTitle(firstName)}</h2>
        <p className="text-base leading-relaxed text-ink/80">
          {t.doneBody(t.hours)}{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-brand-700">{SUPPORT_EMAIL}</a>.
        </p>
        <p className="text-sm text-muted">{t.doneTip}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} onFocusCapture={onFormStart} method="post" className="ph-no-capture flex flex-col gap-5 rounded-[20px] border border-line bg-white p-6 sm:p-8" noValidate>
      {/* Honeypot — hidden from people, filled by bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.name} name="name" required autoComplete="name" placeholder={t.namePh} />
        <Field label={t.business} name="business" autoComplete="organization" placeholder={businessExample} hint={t.optional} />
        <Field label={t.phone} name="phone" type="tel" required autoComplete="tel" placeholder="(555) 555-0142" hint={t.phoneHint} />
        <Field label={t.email} name="email" type="email" autoComplete="email" placeholder={t.emailPh} hint={t.emailHint} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select label={t.trade} name="trade" options={[...TRADES.map((tr) => tr.name), OTHER_TRADE]} optionLabel={label} choose={t.choose} defaultValue={defaultTrade} />
        {enterprise ? (
          <Field label="How many technicians do you have?" name="techCount" type="number" placeholder="25" />
        ) : (
          <Select label={t.teamSize} name="teamSize" options={SIZES} optionLabel={label} choose={t.choose} />
        )}
      </div>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-bold text-ink">{t.bestTime}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {TIMES.map((time, i) => (
            <label key={time} className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-[15px] has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50">
              <input type="radio" name="bestTime" value={time} defaultChecked={i === TIMES.length - 1} className="h-4 w-4 accent-brand-600" />
              {label(time)}
            </label>
          ))}
        </div>
        <span className="text-xs text-faint">{t.timeNote}</span>
      </fieldset>

      <Field label={t.tool} name="currentTool" placeholder={t.toolPh} hint={t.toolHint} />

      {enterprise && (
        <div className="grid gap-2">
          <label htmlFor="needs" className="text-sm font-bold text-ink">What should Servienza connect to, and what needs customizing?</label>
          <textarea id="needs" name="needs" rows={3} maxLength={800} className={inputCls} placeholder="e.g. our accounting system, a customer portal, a report we send every month." />
          <span className="text-xs text-faint">Optional. A rough list is fine.</span>
        </div>
      )}

      <div className="grid gap-2">
        <label htmlFor="note" className="text-sm font-bold text-ink">{t.note}</label>
        <textarea id="note" name="note" rows={3} className={inputCls} placeholder={t.notePh} />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-800">
          {error} {t.alsoEmail} <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold underline">{SUPPORT_EMAIL}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-4 text-[17px] font-bold text-white hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'sending' ? t.sending : submitLabel ?? (enterprise ? 'Talk to us about Enterprise' : t.submit)}
      </button>
      <p className="text-center text-xs text-faint">{t.fine} <a href="/privacy" className="underline">{t.privacy}</a>.</p>
    </form>
  )
}

const inputCls = 'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint/70 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/30'

function Field({ label, name, type = 'text', required, autoComplete, placeholder, hint }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string; placeholder?: string; hint?: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="text-sm font-bold text-ink">
        {label} {required && <span className="text-brand-700" aria-hidden="true">*</span>}
      </label>
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} className={inputCls} />
      {hint && <span className="text-xs text-faint">{hint}</span>}
    </div>
  )
}

function Select({ label, name, options, optionLabel, choose, defaultValue = '' }: { label: string; name: string; options: string[]; optionLabel: (v: string) => string; choose: string; defaultValue?: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="text-sm font-bold text-ink">{label}</label>
      <select id={name} name={name} className={inputCls} defaultValue={options.includes(defaultValue) ? defaultValue : ''}>
        <option value="">{choose}</option>
        {options.map((o) => (
          <option key={o} value={o}>{optionLabel(o)}</option>
        ))}
      </select>
    </div>
  )
}
