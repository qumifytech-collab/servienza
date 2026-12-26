'use client'

import { useEffect, useState } from 'react'
import BookCallForm from './BookCallForm'
import CalEmbed from './CalEmbed'
import { CAL_URL, SETUP_CALL_MINUTES } from '@/lib/site'

type View = 'call' | 'demo'

type Props = {
  /** Label of the calendar tab. The free-setup pages call it "Pick a time" so the offer stays a setup call, not a demo. */
  demoLabel?: string
  /** Passed to the call-back form. */
  defaultTrade?: string
  submitLabel?: string
}

/**
 * /book-a-call: two buttons that switch between the call-back form and the Cal.com calendar.
 * Opens on the form; /book-a-call?view=demo or /book-a-call#book-a-demo opens on the calendar.
 * The form stays mounted while hidden so nothing typed is lost; the calendar loads the first
 * time it is chosen.
 */
export default function BookCallChooser({ demoLabel = 'Book a demo', defaultTrade, submitLabel }: Props = {}) {
  const TABS: { id: View; label: string; hint: string }[] = [
    { id: 'call', label: 'Request a call', hint: 'Leave your number, we call you' },
    { id: 'demo', label: demoLabel, hint: 'Pick a time from our calendar' },
  ]
  const [view, setView] = useState<View>('call')
  const [demoLoaded, setDemoLoaded] = useState(false)

  useEffect(() => {
    const wantsDemo = window.location.hash === '#book-a-demo' || new URLSearchParams(window.location.search).get('view') === 'demo'
    if (wantsDemo) choose('demo')
  }, [])

  function choose(v: View) {
    setView(v)
    if (v === 'demo') setDemoLoaded(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="How would you like to talk to us?" className="grid grid-cols-2 gap-2 rounded-[18px] border border-line bg-ground p-1.5">
        {TABS.map((t) => {
          const active = view === t.id
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              onClick={() => choose(t.id)}
              className={`flex flex-col items-center gap-0.5 rounded-[13px] px-3 py-3 text-center transition-colors ${
                active ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-ink hover:bg-brand-50'
              }`}
            >
              <span className="text-[16px] font-extrabold leading-tight">{t.label}</span>
              <span className={`text-[13px] leading-tight ${active ? 'text-brand-100' : 'text-muted'}`}>{t.hint}</span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id="panel-call" aria-labelledby="tab-call" className={view === 'call' ? '' : 'hidden'}>
        <BookCallForm defaultTrade={defaultTrade} submitLabel={submitLabel} />
      </div>

      <div role="tabpanel" id="panel-demo" aria-labelledby="tab-demo" className={view === 'demo' ? 'flex flex-col gap-3' : 'hidden'}>
        <div className="overflow-hidden rounded-[20px] border border-line bg-white p-2 sm:p-3">{demoLoaded && <CalEmbed />}</div>
        <p className="text-sm text-muted">
          Choose a day and a {SETUP_CALL_MINUTES}-minute slot. You get a confirmation by email with the details. Free, no card. If the calendar does not load,{' '}
          <a href={CAL_URL} className="font-bold text-brand-700">open the booking page</a>.
        </p>
      </div>
    </div>
  )
}
