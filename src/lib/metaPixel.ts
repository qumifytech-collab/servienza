import { SITE_URL } from '@/lib/site'

/**
 * Meta Pixel (Facebook and Instagram ads). One pixel for servienza.com: the existing dataset in
 * Servienza's ad account ("Alok Thuse – Pixel"). A Pixel ID is not a secret; it is visible in the
 * page code of any site that uses one. NEXT_PUBLIC_META_PIXEL_ID overrides it if ever needed.
 *
 * It loads on the live site only (servienza.com / www.servienza.com), so local dev and preview
 * deployments send nothing, and never for a visitor who has opted out (see adOptOutReason).
 *
 * What the privacy policy and the ad team's rules require, and this code must keep true:
 *  - only PageView and the events sent with metaTrack() below; automatic event collection is off
 *  - nothing a visitor typed is ever sent: no names, emails, phone numbers, addresses or booking
 *    details, in event parameters or in page URLs, and no manual matching
 *  - automatic advanced matching stays off (that switch is in Meta Events Manager, not here)
 */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '857679726536366'

const LIVE_HOST = new URL(SITE_URL).hostname

/**
 * A visitor's opt-out of advertising tools. Two ways in:
 *  - 'gpc': the browser sends the Global Privacy Control signal ("do not sell or share")
 *  - 'choice': they pressed "Turn off advertising tools" on /privacy (Your privacy choices)
 * The choice is a cookie on .servienza.com so the sign-up page on app.servienza.com can honour it
 * too; any pixel added there must check the same cookie and the same signal.
 */
const OPT_OUT_COOKIE = 'svz_ad_optout'

export function adOptOutReason(): 'gpc' | 'choice' | null {
  if (typeof window === 'undefined') return null
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return 'gpc'
  return document.cookie.split('; ').includes(`${OPT_OUT_COOKIE}=1`) ? 'choice' : null
}

export function setAdOptOut(optOut: boolean) {
  const host = window.location.hostname
  const domain = host === LIVE_HOST || host.endsWith(`.${LIVE_HOST}`) ? `; domain=.${LIVE_HOST}` : ''
  const age = optOut ? 60 * 60 * 24 * 365 * 2 : 0
  document.cookie = `${OPT_OUT_COOKIE}=${optOut ? 1 : ''}; path=/; max-age=${age}; SameSite=Lax${domain}`
  // If the pixel is already on this page, stop it sending anything more (or let it resume).
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq
  if (typeof fbq === 'function') fbq('consent', optOut ? 'revoke' : 'grant')
  // Same for Google tags already on this page: Tag Manager reads this consent state. It is only
  // sent if the container is loaded; a later page load skips the container entirely.
  const w = window as unknown as { dataLayer?: unknown[] }
  if (Array.isArray(w.dataLayer)) {
    const state = optOut ? 'denied' : 'granted'
    // Tag Manager only accepts consent commands pushed as an arguments object, as gtag() does.
    const gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    } as (...args: unknown[]) => void
    gtag('consent', 'update', { ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state })
  }
}

/** True only in the browser, on the live site, for a visitor who has not opted out. */
export function metaPixelEnabled(): boolean {
  if (typeof window === 'undefined' || !META_PIXEL_ID) return false
  if (adOptOutReason()) return false
  const host = window.location.hostname
  return host === LIVE_HOST || host === `www.${LIVE_HOST}`
}

/**
 * PageView: a page was opened. Lead: a call-back request was accepted by our server.
 * Schedule: a time was booked on the calendar. Parameters must be non-personal labels,
 * e.g. { service_type: 'pool_service' }.
 */
export function metaTrack(event: 'PageView' | 'Lead' | 'Schedule', params?: Record<string, string>) {
  if (typeof window === 'undefined') return
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq
  if (typeof fbq !== 'function') return
  if (params) fbq('track', event, params)
  else fbq('track', event)
}

/** Names of the setup-call form's fields. They must never be in a page address the pixel reports. */
const FORM_FIELDS = ['name', 'business', 'phone', 'email', 'teamSize', 'bestTime', 'currentTool', 'note', 'website']

/**
 * Removes form fields from the page address before the pixel reads it. The form is sent in the
 * background and never puts values in the address; this covers the one case where it could, a
 * submit pressed before the page's script has loaded.
 */
export function scrubFormFieldsFromUrl() {
  const url = new URL(window.location.href)
  let changed = false
  for (const f of FORM_FIELDS) {
    if (url.searchParams.has(f)) {
      url.searchParams.delete(f)
      changed = true
    }
  }
  if (changed) window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
}
