import { SITE_URL } from '@/lib/site'
import { adOptOutReason } from '@/lib/metaPixel'

/**
 * Google Tag Manager, for Google Ads measurement. The container belongs to Servienza but sits in
 * the ad team's (Qumify) Tag Manager account; they add and change the tags inside it, so nothing
 * here says which Google tags run. A container ID is not a secret. NEXT_PUBLIC_GTM_ID overrides it.
 *
 * Same rules as the Meta Pixel (src/lib/metaPixel.ts), and the privacy policy depends on them:
 *  - loads on the live site only (servienza.com / www.servienza.com), never in dev or previews
 *  - never for a visitor who has opted out ("Your privacy choices" or Global Privacy Control).
 *    That is also why there is no <noscript> iframe: without scripts the opt-out cannot be read.
 *  - events carry a name only: nothing a visitor typed is ever pushed to the data layer
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-K6Q9RRNR'

const LIVE_HOST = new URL(SITE_URL).hostname

type DataLayerWindow = Window & { dataLayer?: unknown[]; __svzGtmLoaded?: boolean }

/** True only in the browser, on the live site, for a visitor who has not opted out. */
export function googleTagEnabled(): boolean {
  if (typeof window === 'undefined' || !GTM_ID) return false
  if (adOptOutReason()) return false
  const host = window.location.hostname
  return host === LIVE_HOST || host === `www.${LIVE_HOST}`
}

/** Google's standard Tag Manager snippet, run once per page load. */
export function loadGoogleTagManager() {
  const w = window as DataLayerWindow
  if (w.__svzGtmLoaded) return
  // Already installed some other way (for example pasted into the page): do not load it twice.
  if (document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${GTM_ID}"]`)) {
    w.__svzGtmLoaded = true
    return
  }
  w.__svzGtmLoaded = true
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  const first = document.getElementsByTagName('script')[0]
  if (first?.parentNode) first.parentNode.insertBefore(s, first)
  else document.head.appendChild(s)
}

/**
 * Events the ad team's container listens for. Name only, no parameters.
 *  - servienza_setup_request_success: the setup-call form was accepted by our server.
 *  - servienza_start_free_click: a link to the sign-up page was clicked, on any page (see
 *    StartFreeClickTracker). It measures intent only: the sign-up itself happens on
 *    app.servienza.com, which carries no tags (decided 28 Dec 2026). The container's built-in
 *    Page Path variable says which page the click came from.
 */
export function gtmEvent(event: 'servienza_setup_request_success' | 'servienza_start_free_click') {
  if (!googleTagEnabled()) return
  const w = window as DataLayerWindow
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event })
}
