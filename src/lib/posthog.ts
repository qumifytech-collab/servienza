import posthog from 'posthog-js'
import { SITE_URL } from '@/lib/site'
import { adOptOutReason, scrubFormFieldsFromUrl } from '@/lib/metaPixel'

/**
 * PostHog, for our own website analytics: which pages are opened and what is clicked on them.
 * It is not an advertising tool and nothing here goes to an ad platform.
 *
 * The project key is not a secret (it is visible in the page code of any site that uses PostHog).
 * It comes from NEXT_PUBLIC_POSTHOG_KEY; next.config.js also accepts the name NEXT_POSTHOG_KEY.
 * With no key set, PostHog stays off.
 *
 * Same rules as the Meta Pixel and Google Tag Manager, and the privacy policy depends on them:
 *  - loads on the live site only (servienza.com / www.servienza.com), never in dev or previews
 *  - never for a visitor who has opted out ("Your privacy choices" or Global Privacy Control)
 *  - nothing a visitor typed is sent: the setup-call form carries the ph-no-capture class, form
 *    fields are removed from the page address first, and events carry non-personal labels only
 *  - session replay is on (privacy policy, "Website and product analytics"). Page text and images
 *    are visible; everything typed is masked. The setup-call form is not in a replay at all
 *    (ph-no-capture shows it as an empty block), and the thank-you line that repeats the
 *    visitor's first name carries ph-mask. Do not unmask inputs or the form without changing the
 *    privacy policy first.
 */
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || ''
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'

const LIVE_HOST = new URL(SITE_URL).hostname

let started = false

/** True only in the browser, on the live site, with a key set, for a visitor who has not opted out. */
export function posthogEnabled(): boolean {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return false
  if (adOptOutReason()) return false
  const host = window.location.hostname
  return host === LIVE_HOST || host === `www.${LIVE_HOST}`
}

/** Starts PostHog once per page load. Page views (including page changes without a reload) and clicks are then recorded by PostHog itself. */
export function startPostHog() {
  if (started || !posthogEnabled()) return
  started = true
  scrubFormFieldsFromUrl()
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    defaults: '2025-05-24',
    // Session replay. Whether it runs at all, and whether page text and images are shown, are
    // switches in PostHog's project settings (the pages are public marketing copy, so showing
    // them gives nothing away). What is typed is different: every input stays masked here,
    // whatever that settings page says.
    session_recording: { maskAllInputs: true },
  })
}

/**
 * Our own named events, alongside the clicks and page views PostHog records by itself.
 *  - servienza_start_free_click: a link to the sign-up page was clicked (intent, not a sign-up)
 *  - servienza_setup_form_started: the visitor first clicked or typed in the setup-call form.
 *    With the page view and the success event it splits "never began" from "began, did not send"
 *  - servienza_setup_request_success: the setup-call form was accepted by our server
 *  - servienza_demo_booked: a time was booked on the calendar
 * Properties must be non-personal labels, e.g. { service_type: 'pool_service' } or { form: 'setup_call' }.
 */
export function posthogEvent(
  event: 'servienza_start_free_click' | 'servienza_setup_form_started' | 'servienza_setup_request_success' | 'servienza_demo_booked',
  props?: Record<string, string>,
) {
  if (!started || !posthogEnabled()) return
  posthog.capture(event, props)
}

/** Called when the visitor changes "Your privacy choices": stop PostHog on this page, or let it start again. */
export function posthogApplyOptOut(optOut: boolean) {
  if (optOut) {
    if (started) posthog.opt_out_capturing()
    return
  }
  startPostHog()
  if (started) posthog.opt_in_capturing()
}
