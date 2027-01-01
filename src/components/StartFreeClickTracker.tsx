'use client'

import { useEffect } from 'react'
import { gtmEvent } from '@/lib/googleTag'
import { posthogEvent } from '@/lib/posthog'
import { SIGNUP_URL } from '@/lib/site'

/**
 * Pushes `servienza_start_free_click` to Google Tag Manager and PostHog when any link to the sign-up page is
 * clicked: every "Start free" button, the nav button, plan cards and in-text links, on every page.
 * One listener on the document, so new buttons are covered without touching them. Renders nothing.
 *
 * It measures intent, not completed sign-ups. gtmEvent() does nothing off the live site or for a
 * visitor who opted out, and the Meta Pixel is not involved.
 */
export default function StartFreeClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (link && link.href.startsWith(SIGNUP_URL)) {
        gtmEvent('servienza_start_free_click')
        posthogEvent('servienza_start_free_click')
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
