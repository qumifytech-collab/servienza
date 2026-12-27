'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { BOOK_CALL_URL, LOGIN_URL, NAV, SIGNUP_URL } from '@/lib/site'
import { Logo } from './Logo'
import { siteText, useSiteLang } from '@/content/siteEs'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  // Spanish pages (addresses ending in /es) get the menu in Spanish; the links are unchanged.
  const lang = useSiteLang()
  const t = (s: string) => siteText(lang, s)

  // Tell browsers and screen readers which language the page is in as people move between pages.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Close the drawer on navigation and lock scroll while it is open.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => (href.startsWith('/#') ? false : pathname === href || pathname.startsWith(href + '/'))

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-8">
        <Logo />
        <nav aria-label={t('Main')} className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`text-[15px] font-semibold hover:text-ink ${isActive(n.href) ? 'text-brand-700' : 'text-ink/75'}`}>
              {t(n.label)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={LOGIN_URL} className="hidden px-3.5 py-2.5 text-[15px] font-semibold text-ink/75 hover:text-ink sm:inline-block">
            {t('Log in')}
          </a>
          <a href={SIGNUP_URL} className="rounded-[10px] bg-brand-600 px-4 py-2.5 text-[14px] font-bold text-white hover:bg-brand-700 sm:text-[15px]">
            {t('Start free')}
          </a>
          <Link
            href={BOOK_CALL_URL}
            className="hidden rounded-[10px] border border-line bg-white px-4 py-2.5 text-[15px] font-bold text-ink hover:border-ink/30 md:inline-block"
          >
            {t('Book a demo')}
          </Link>
          <button
            type="button"
            aria-label={t(open ? 'Close menu' : 'Open menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-ground lg:hidden">
          <nav aria-label={t('Main mobile')} className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-8">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-lg px-2 py-3 text-[17px] font-bold text-ink hover:bg-white">
                {t(n.label)}
              </Link>
            ))}
            <Link href={BOOK_CALL_URL} className="rounded-lg px-2 py-3 text-[17px] font-bold text-ink hover:bg-white">
              {t('Book a demo')}
            </Link>
            <a href={LOGIN_URL} className="rounded-lg px-2 py-3 text-[17px] font-bold text-ink/75 hover:bg-white">
              {t('Log in')}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
