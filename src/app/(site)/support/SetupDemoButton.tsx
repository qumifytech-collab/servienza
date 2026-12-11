'use client'

import { useEffect, useRef } from 'react'
import BookCallForm from '@/components/BookCallForm'

/**
 * "Set up a demo" on the support page: opens the same form as /book-a-call in a dialog. The form
 * posts to /api/book-call, which forwards the request to the API (Admin → Setup calls) and sends
 * the notification email; the request carries this page's URL as its source.
 *
 * Native <dialog>: Escape and the backdrop close it, focus is trapped by the browser, no library.
 */
export default function SetupDemoButton() {
  const ref = useRef<HTMLDialogElement>(null)

  // Close on backdrop click (clicks on the dialog's own box land on children, not the dialog).
  useEffect(() => {
    const d = ref.current
    if (!d) return
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close()
    }
    d.addEventListener('click', onClick)
    return () => d.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="inline-flex items-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
      >
        Set up a demo
      </button>

      <dialog
        ref={ref}
        aria-labelledby="demo-title"
        className="w-[min(100vw-2rem,680px)] rounded-[24px] bg-transparent p-0 backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]"
      >
        <div className="relative">
          <div className="mb-3 flex items-start justify-between gap-4 px-1">
            <div>
              <h2 id="demo-title" className="text-xl font-extrabold text-white">Book a free setup call</h2>
              <p className="mt-1 text-sm text-white/80">Pick a time; a real person calls you and sets the account up with you.</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="max-h-[80vh] overflow-y-auto rounded-[20px]">
            <BookCallForm />
          </div>
        </div>
      </dialog>
    </>
  )
}
