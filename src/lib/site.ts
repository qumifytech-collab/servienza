/**
 * Single source of truth for site-wide facts. Change a number here, it changes everywhere
 * (pages, JSON-LD, llms.txt).
 */
export const SITE_URL = 'https://servienza.com'
export const SITE_NAME = 'Servienza'
export const LEGAL_ENTITY = 'Qumify Technologies Inc.'

export const APP_URL = 'https://app.servienza.com'
export const SIGNUP_URL = `${APP_URL}/signup`
export const LOGIN_URL = `${APP_URL}/login`

/** Where "Talk to a human" / "Book a setup call" go — the in-house request form. */
export const BOOK_CALL_URL = '/book-a-call'
/** Enterprise "Talk to us": the same form, opened as an Enterprise enquiry (asks for technician count and what needs connecting). */
export const ENTERPRISE_CALL_URL = `${BOOK_CALL_URL}?plan=enterprise`

/** Cal.com event shown on /book-a-call (inline calendar with open times). Empty hides the calendar. */
export const CAL_LINK = 'alex-servienza/30min'
export const CAL_URL = `https://cal.com/${CAL_LINK}`
/** Length of the setup call; matches the Cal.com event. */
export const SETUP_CALL_MINUTES = 30

export const SUPPORT_EMAIL = 'at@servienza.com'
/** WhatsApp Business number in E.164 digits only (no +, spaces or dashes). Empty string hides every WhatsApp button. */
export const WHATSAPP_NUMBER = '15619755547'
/** Click-to-chat link; `text` is prefilled in the visitor's composer. */
export function whatsappUrl(text = 'Hi Servienza — ') {
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : ''
}
export const SUPPORT_HOURS = 'Monday–Friday, 8am–6pm ET'

export const APP_STORE_URL = 'https://apps.apple.com/app/servienza/id6827989036' // live 21 Nov 2026
/** Empty until Play review clears; the store buttons hide a store whose link is empty. */
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.servienza.app' // package from app.config.js

export { TRIAL_DAYS } from '@/content/plans'

/** One-line description reused in metadata, Organization JSON-LD and llms.txt. */
export const SITE_TAGLINE =
  'Scheduling, estimates, invoicing and payments for small service businesses — a phone app for the field and a web app for the office, set up with you by a real person.'

export const NAV = [
  { href: '/#how', label: 'How it works' },
  { href: '/features', label: 'Features' },
  { href: '/industries', label: 'Your trade' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/support', label: 'Setup & support' },
  { href: '/blog', label: 'Blog' },
] as const
