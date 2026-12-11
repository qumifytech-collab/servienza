'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * "Servienza AI — coming soon" demo on the home page: a looping, GIF-like chat that types two
 * questions and shows the assistant's answers. Pure CSS/JS so it stays crisp, weighs nothing and
 * the copy is editable here. Respects prefers-reduced-motion by showing both exchanges at once.
 *
 * Edit EXCHANGES to change the script. Timings are in ms.
 */
type Line = { kind: 'text' | 'item' | 'note'; text: string; strong?: string }
type Exchange = { q: string; lookup: string; a: Line[] }

const EXCHANGES: Exchange[] = [
  {
    q: 'What are my outstanding invoices from the past month?',
    lookup: 'Looked up invoices',
    a: [
      { kind: 'text', text: 'Three invoices from the past month are overdue, $1,118.50 in total:' },
      { kind: 'item', strong: 'Lakeside HOA', text: ' — #1037, $640.00, 19 days overdue' },
      { kind: 'item', strong: 'Hartwell Residence', text: ' — #1042, $286.00, 12 days overdue' },
      { kind: 'item', strong: 'Nguyen Residence', text: ' — #1051, $192.50, 5 days overdue' },
      { kind: 'note', text: 'All three were sent by text and email; reminders went out on day 3 and day 7. Lakeside HOA usually pays on the 25th.' },
    ],
  },
  {
    q: 'What is the schedule for Carlos Lopez today?',
    lookup: 'Looked up schedule',
    a: [
      { kind: 'text', text: 'Carlos has 6 stops today, 7:30 am – 3:45 pm, 41 miles:' },
      { kind: 'item', strong: '7:30', text: ' Hartwell Residence — weekly service' },
      { kind: 'item', strong: '8:40', text: ' Lakeside HOA Clubhouse — heater error, follow-up' },
      { kind: 'item', strong: '10:00', text: ' Brookfield Dental — filter gasket install (part on truck)' },
      { kind: 'item', strong: '11:30', text: ' Nguyen Residence — re-check after treatment' },
      { kind: 'item', strong: '1:15', text: ' Alvarez Residence — duct-cleaning estimate' },
      { kind: 'item', strong: '2:45', text: ' Harbor Club — quarterly' },
      { kind: 'note', text: 'He finished stop 2 at 9:21, twelve minutes ahead. Brookfield Dental asked for a text before arrival.' },
    ],
  },
]

const T = { type: 38, afterQuestion: 500, thinking: 1100, line: 260, hold: 4200, between: 700 }

type Phase = 'typing' | 'thinking' | 'answering' | 'hold'

export default function AiAssistantPreview() {
  const [reduced, setReduced] = useState(false)
  const [idx, setIdx] = useState(0)
  const [typed, setTyped] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')
  const [shown, setShown] = useState(0)
  const [history, setHistory] = useState<number[]>([]) // finished exchanges kept above the live one
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // The script runner: one timer at a time, driven by phase.
  useEffect(() => {
    if (reduced) return
    const ex = EXCHANGES[idx]
    let t: ReturnType<typeof setTimeout>
    if (phase === 'typing') {
      if (typed < ex.q.length) t = setTimeout(() => setTyped((n) => n + 1), T.type)
      else t = setTimeout(() => setPhase('thinking'), T.afterQuestion)
    } else if (phase === 'thinking') {
      t = setTimeout(() => setPhase('answering'), T.thinking)
    } else if (phase === 'answering') {
      if (shown < ex.a.length) t = setTimeout(() => setShown((n) => n + 1), T.line)
      else t = setTimeout(() => setPhase('hold'), 0)
    } else {
      t = setTimeout(() => {
        const next = (idx + 1) % EXCHANGES.length
        setHistory(next === 0 ? [] : [...history, idx])
        setIdx(next)
        setTyped(0)
        setShown(0)
        setPhase('typing')
      }, next_delay(idx))
    }
    return () => clearTimeout(t)
  }, [reduced, idx, typed, phase, shown, history])

  // Keep the newest line in view.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [typed, shown, phase, history])

  const ex = EXCHANGES[idx]

  return (
    <div className="w-full max-w-[640px] overflow-hidden rounded-[22px] border border-line bg-white shadow-float">
      {/* Panel header, like the in-app drawer */}
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[16px] font-extrabold">Servienza AI</span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.6px] text-brand-700">Coming soon</span>
          </div>
          <p className="mt-1 text-[13px] leading-snug text-muted">
            Ask about your customers, invoices, service requests and schedule. It looks things up; it doesn&rsquo;t change anything.
          </p>
        </div>
        <span aria-hidden="true" className="text-faint">✕</span>
      </div>

      {/* Transcript */}
      <div ref={scroller} className="flex h-[400px] flex-col gap-3 overflow-y-auto px-5 py-4 sm:h-[440px]" aria-live="polite">
        {reduced
          ? EXCHANGES.map((e, i) => <ExchangeView key={i} ex={e} typed={e.q.length} shown={e.a.length} phase="hold" />)
          : (
            <>
              {history.map((i) => (
                <ExchangeView key={`h${i}`} ex={EXCHANGES[i]} typed={EXCHANGES[i].q.length} shown={EXCHANGES[i].a.length} phase="hold" />
              ))}
              <ExchangeView ex={ex} typed={typed} shown={shown} phase={phase} />
            </>
          )}
      </div>

      {/* Composer */}
      <div className="border-t border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 rounded-xl border border-line bg-ground px-3 py-2.5 text-[14px] text-faint">Ask a question…</div>
          <div className="rounded-xl bg-brand-600 px-4 py-2.5 text-[14px] font-bold text-white opacity-60">Send</div>
        </div>
      </div>
    </div>
  )
}

function next_delay(idx: number) {
  return idx === EXCHANGES.length - 1 ? T.hold + T.between : T.hold
}

function ExchangeView({ ex, typed, shown, phase }: { ex: Exchange; typed: number; shown: number; phase: Phase }) {
  const questionDone = typed >= ex.q.length
  return (
    <>
      {/* User bubble */}
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-[15px] leading-snug text-white">
          {ex.q.slice(0, typed)}
          {!questionDone && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-white/90" aria-hidden="true" />}
        </div>
      </div>

      {/* Thinking dots */}
      {phase === 'thinking' && (
        <div className="flex justify-start">
          <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-line bg-ground px-4 py-3" aria-label="Thinking">
            <Dot delay="0ms" /><Dot delay="150ms" /><Dot delay="300ms" />
          </div>
        </div>
      )}

      {/* Answer */}
      {(phase === 'answering' || phase === 'hold') && (
        <div className="flex flex-col gap-1.5">
          <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-ground px-4 py-3 text-[15px] leading-snug text-ink">
            {ex.a.slice(0, shown).map((l, i) =>
              l.kind === 'item' ? (
                <div key={i} className="mt-1 flex gap-2 pl-1">
                  <span aria-hidden="true" className="text-faint">•</span>
                  <span><span className="font-bold text-brand-700">{l.strong}</span>{l.text}</span>
                </div>
              ) : (
                <p key={i} className={l.kind === 'note' ? 'mt-2 text-[14px] text-muted' : ''}>{l.text}</p>
              ),
            )}
          </div>
          {shown >= ex.a.length && <div className="text-[12px] text-faint">{ex.lookup}</div>}
        </div>
      )}
    </>
  )
}

function Dot({ delay }: { delay: string }) {
  return <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-faint" style={{ animationDelay: delay }} aria-hidden="true" />
}
