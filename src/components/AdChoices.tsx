'use client'

import { useEffect, useState } from 'react'
import { adOptOutReason, setAdOptOut } from '@/lib/metaPixel'
import { posthogApplyOptOut } from '@/lib/posthog'

/**
 * "Your privacy choices" on /privacy: switches advertising tools off (or back on) for this
 * browser. A browser that sends the Global Privacy Control signal is already opted out, and the
 * switch says so. The choice is kept in a cookie, so clearing cookies resets it.
 */
export default function AdChoices() {
  const [reason, setReason] = useState<'gpc' | 'choice' | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReason(adOptOutReason())
    setReady(true)
  }, [])

  if (!ready) return null

  if (reason === 'gpc') {
    return (
      <p className="rounded-xl border border-slate-200 bg-white p-4 text-[15px]" role="status">
        <strong>Advertising tools are off for this browser.</strong> Your browser sends a Global Privacy Control signal, and we treat it as an opt-out.
      </p>
    )
  }

  const off = reason === 'choice'
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-[15px]" role="status" aria-live="polite">
        <strong>{off ? 'Advertising tools are off for this browser.' : 'Advertising tools are on for this browser.'}</strong>{' '}
        {off ? 'We will not load advertising pixels or share your website activity with advertising platforms.' : 'Turn them off to stop us sharing your website activity with advertising platforms.'}
      </p>
      <button
        type="button"
        onClick={() => {
          setAdOptOut(!off)
          // The same switch covers PostHog website analytics.
          posthogApplyOptOut(!off)
          setReason(adOptOutReason())
        }}
        className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
      >
        {off ? 'Turn back on' : 'Turn off advertising tools'}
      </button>
    </div>
  )
}
