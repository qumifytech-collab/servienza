'use client'

import Link from 'next/link'
import { Logo } from './Logo'
import { TRADES } from '@/content/trades'
import { COMPETITORS } from '@/content/competitors'
import { SUPPORT_EMAIL, SUPPORT_HOURS, LEGAL_ENTITY, WHATSAPP_NUMBER, whatsappUrl } from '@/lib/site'
import { siteText, useSiteLang, whatsappGreeting } from '@/content/siteEs'

export default function Footer() {
  const year = new Date().getFullYear()
  // Spanish pages (addresses ending in /es) get the footer in Spanish; the links are unchanged.
  const lang = useSiteLang()
  const t = (s: string) => siteText(lang, s)
  return (
    <footer className="bg-ink text-[#B4B9C1]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-8 pt-14 sm:px-8">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-xs flex-col gap-3">
            <Logo light />
            <p className="text-sm leading-relaxed">{t('Software for people who do the work themselves.')}</p>
            <p className="text-sm leading-relaxed">
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#B4B9C1] hover:text-white">{SUPPORT_EMAIL}</a>
              {WHATSAPP_NUMBER && (
                <>
                  {' · '}
                  <a href={whatsappUrl(whatsappGreeting(lang))} target="_blank" rel="noopener" className="text-[#B4B9C1] hover:text-white">
                    WhatsApp
                  </a>
                </>
              )}
              <br />
              {t(SUPPORT_HOURS)}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-8 text-sm sm:grid-cols-4">
            <FooterCol title={t('Product')} links={[
              { href: '/#how', label: t('How it works') },
              { href: '/features', label: t('Features') },
              { href: '/pricing', label: t('Pricing') },
              { href: '/support', label: t('Setup & support') },
              { href: '/#faq', label: t('Questions') },
              { href: '/blog', label: 'Blog' },
            ]} />
            <FooterCol title={t('Your trade')} links={TRADES.map((trade) => ({ href: `/industries/${trade.slug}`, label: t(trade.short) }))} />
            <FooterCol title={t('Compare')} links={[...COMPETITORS.map((c) => ({ href: `/compare/${c.slug}`, label: `vs ${c.name}` })), { href: '/compare', label: t('All comparisons') }]} />
            <FooterCol title={t('Company')} links={[
              { href: '/support', label: t('Contact') },
              { href: '/support', label: t('Help center') },
              { href: '/privacy', label: t('Privacy') },
              { href: '/terms', label: t('Terms') },
              { href: '/sms-opt-in', label: t('SMS policy') },
              { href: '/delete-account', label: t('Delete account') },
            ]} />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-[13px]">
          <span>© {year} {LEGAL_ENTITY} · Servienza. {t('All rights reserved.')}</span>
          <span>{t('Made in the USA')}</span>
        </div>
        <p className="text-[13px]">
          {t('We use cookies and pixels for advertising.')}{' '}
          <Link href="/privacy#cookies" className="text-[#B4B9C1] underline underline-offset-2 hover:text-white">{t('Learn more')}</Link>
          {' · '}
          <Link href="/privacy#choices" className="text-[#B4B9C1] underline underline-offset-2 hover:text-white">{t('Your privacy choices')}</Link>
        </p>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <b className="text-white">{title}</b>
      {links.map((l) => (
        <Link key={l.href + l.label} href={l.href} className="text-[#B4B9C1] hover:text-white">
          {l.label}
        </Link>
      ))}
    </div>
  )
}
