'use client'

import { useEffect } from 'react'
import { CAL_LINK } from '@/lib/site'
import { metaTrack } from '@/lib/metaPixel'
import { posthogEvent } from '@/lib/posthog'

const NS = 'setup-call'
const ELEMENT_ID = 'cal-setup-call'

/**
 * Cal.com inline calendar for the setup call: shows the open times and books one on the spot.
 * This is Cal.com's own embed snippet (Event type → Embed → Inline), run once on mount. The event
 * it shows is CAL_LINK in src/lib/site.ts.
 */
export default function CalEmbed() {
  useEffect(() => {
    /* eslint-disable */
    const w = window as any
    ;(function (C: any, A: string, L: string) {
      const p = function (a: any, ar: any) { a.q.push(ar) }
      const d = C.document
      C.Cal = C.Cal || function () {
        const cal = C.Cal
        const ar = arguments
        if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true }
        if (ar[0] === L) {
          const api: any = function () { p(api, arguments) }
          const namespace = ar[1]
          api.q = api.q || []
          if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]) } else p(cal, ar)
          return
        }
        p(cal, ar)
      }
    })(w, 'https://app.cal.com/embed/embed.js', 'init')
    w.Cal('init', NS, { origin: 'https://app.cal.com' })
    w.Cal.config = w.Cal.config || {}
    w.Cal.config.forwardQueryParams = true
    w.Cal.ns[NS]('inline', {
      elementOrSelector: `#${ELEMENT_ID}`,
      config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
      calLink: CAL_LINK,
    })
    w.Cal.ns[NS]('ui', { hideEventTypeDetails: false, layout: 'month_view' })
    // Cal.com's own signal that a booking was made (not a click, not a slot being picked).
    // Sent to Meta as Schedule with no details of the booking.
    w.Cal.ns[NS]('on', { action: 'bookingSuccessfulV2', callback: () => {
        metaTrack('Schedule')
        posthogEvent('servienza_demo_booked')
      },
    })
    /* eslint-enable */
  }, [])

  return <div id={ELEMENT_ID} className="min-h-[520px] w-full overflow-auto" />
}
