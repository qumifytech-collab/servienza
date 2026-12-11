'use client'

import { useEffect, useRef, useState } from 'react'
import { SITE_NAME } from '@/lib/site'

export type DemoLang = 'en' | 'es'

const LABEL: Record<DemoLang, string> = { en: 'English', es: 'Español' }

/**
 * Wide player for tablets and up, phone-framed 9:16 player under 640px — both rendered, one hidden
 * by CSS, because a <source media> switch is not re-evaluated after load. Muted autoplay is the only
 * autoplay browsers allow; the native controls give sound. Switching language swaps the sources and
 * restarts from the same point so the viewer doesn't lose their place.
 *
 * First language: the browser's preferred language if we have it (a Spanish-set phone gets Español),
 * else the first one available. Saved to localStorage so the choice sticks across visits.
 */
export default function DemoVideoPlayer({ langs }: { langs: DemoLang[] }) {
  const [lang, setLang] = useState<DemoLang>(langs[0])
  const wide = useRef<HTMLVideoElement>(null)
  const phone = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('servienza-demo-lang') as DemoLang | null
      if (saved && langs.includes(saved)) return setLang(saved)
      const nav = navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
      if (langs.includes(nav)) setLang(nav)
    } catch {
      /* storage unavailable: keep the default */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pick = (next: DemoLang) => {
    if (next === lang) return
    const t = (wide.current?.currentTime || phone.current?.currentTime) ?? 0
    setLang(next)
    try {
      localStorage.setItem('servienza-demo-lang', next)
    } catch {
      /* ignore */
    }
    // After React swaps the src, resume from the same spot.
    requestAnimationFrame(() => {
      for (const v of [wide.current, phone.current]) {
        if (!v) continue
        v.currentTime = t
        v.play().catch(() => {})
      }
    })
  }

  const src = (shape: 'wide' | 'phone') => `/video/servienza-30s-${shape}-${lang}`

  return (
    <div className="flex w-full flex-col items-center gap-5">
      {langs.length > 1 && (
        <div role="group" aria-label="Video language" className="flex rounded-full border border-line bg-ground p-1">
          {langs.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => pick(l)}
              aria-pressed={l === lang}
              className={
                'rounded-full px-4 py-1.5 text-sm font-bold transition-colors ' +
                (l === lang ? 'bg-ink text-white' : 'text-muted hover:text-ink')
              }
            >
              {LABEL[l]}
            </button>
          ))}
        </div>
      )}

      {/* Wide: tablets and up */}
      <div className="hidden w-full max-w-[960px] overflow-hidden rounded-[22px] border border-line bg-ink shadow-float sm:block">
        <video
          key={`wide-${lang}`}
          ref={wide}
          className="block aspect-video w-full"
          src={`${src('wide')}.mp4`}
          poster={`${src('wide')}.jpg`}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={`${SITE_NAME} in 30 seconds (${LABEL[lang]})`}
        />
      </div>

      {/* Phone: under 640px */}
      <div className="w-full max-w-[300px] overflow-hidden rounded-[32px] border-[6px] border-ink bg-ink shadow-float sm:hidden">
        <video
          key={`phone-${lang}`}
          ref={phone}
          className="block aspect-[9/16] w-full"
          src={`${src('phone')}.mp4`}
          poster={`${src('phone')}.jpg`}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={`${SITE_NAME} in 30 seconds (${LABEL[lang]})`}
        />
      </div>

      <p className="text-[13px] text-faint">Tap the speaker for sound.</p>
    </div>
  )
}
