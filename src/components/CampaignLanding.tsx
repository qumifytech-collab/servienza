import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaBand from '@/components/CtaBand'
import { Button, Check, CheckList, Container, Eyebrow, Faq, H2, Lead, Screenshot } from '@/components/ui'
import { CAMPAIGNS, CAMPAIGN_LANGS, CAMPAIGN_LOCALES, type Campaign, type CampaignIcon, type CampaignLang } from '@/content/campaigns'
import { EXTRA_SEAT_MONTHLY, FREE_MONTHLY_PAYMENTS, PLANS } from '@/content/plans'
import { BOOK_CALL_URL, SIGNUP_URL, SITE_URL, TRIAL_DAYS } from '@/lib/site'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, pageMetadata } from '@/lib/seo'

/** The number printed on every brochure panel. */
const PHONE_DISPLAY = '(561) 975-5547'
const PHONE_HREF = 'tel:+15619755547'

const TEAM = PLANS.find((p) => p.id === 'paid')!

function isLang(lang: string): lang is CampaignLang {
  return (CAMPAIGN_LANGS as string[]).includes(lang)
}

/** hreflang links so each language version points at the others. */
function languageAlternates(slug: string) {
  return {
    en: `${SITE_URL}/${slug}`,
    ...Object.fromEntries(CAMPAIGN_LANGS.map((l) => [l, `${SITE_URL}/${slug}/${l}`])),
  }
}

export function campaignMetadata(slug: string): Metadata {
  const campaign = CAMPAIGNS[slug]
  if (!campaign) return {}
  const meta = pageMetadata({ title: campaign.seoTitle, description: campaign.description, path: `/${campaign.slug}` })
  return { ...meta, alternates: { ...meta.alternates, languages: languageAlternates(campaign.slug) } }
}

export function campaignLocalizedMetadata(slug: string, lang: string): Metadata {
  const campaign = CAMPAIGNS[slug]
  if (!campaign || !isLang(lang)) return {}
  const t = campaign.i18n[lang]
  const meta = pageMetadata({ title: t.headline.replace(/\.$/, ''), description: t.sub, path: `/${campaign.slug}/${lang}` })
  return { ...meta, alternates: { ...meta.alternates, languages: languageAlternates(campaign.slug) } }
}

/** For generateStaticParams in each page's [lang] folder. */
export function campaignLangParams() {
  return CAMPAIGN_LANGS.map((lang) => ({ lang }))
}

function signupUrl(campaign: Campaign, lang?: CampaignLang) {
  const content = lang ? `&utm_content=${lang}` : ''
  return `${SIGNUP_URL}?trade=${encodeURIComponent(campaign.signupTrade)}&utm_source=brochure&utm_medium=print&utm_campaign=${encodeURIComponent(campaign.campaign)}${content}`
}

/** English · Español · Português — the brochure is printed in all three, so the page offers all three. */
function LanguageLinks({ slug, current }: { slug: string; current: 'en' | CampaignLang }) {
  const items: { code: 'en' | CampaignLang; label: string; href: string }[] = [
    { code: 'en', label: 'English', href: `/${slug}` },
    ...CAMPAIGN_LANGS.map((l) => ({ code: l, label: CAMPAIGN_LOCALES[l].label, href: `/${slug}/${l}` })),
  ]
  return (
    <nav aria-label="Language" className="flex flex-wrap gap-2">
      {items.map((it) =>
        it.code === current ? (
          <span key={it.code} aria-current="page" className="rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-bold text-white">{it.label}</span>
        ) : (
          <Link key={it.code} href={it.href} hrefLang={it.code} lang={it.code} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-bold text-ink hover:bg-ground">{it.label}</Link>
        ),
      )}
    </nav>
  )
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

const ICON_PATHS: Record<CampaignIcon, string[]> = {
  calendar: ['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M16 2v4M8 2v4M3 10h18'],
  clipboard: ['M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M9 14l2 2 4-4'],
  card: ['M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M2 10h20'],
  repeat: ['M17 2l4 4-4 4', 'M3 11v-1a4 4 0 0 1 4-4h14', 'M7 22l-4-4 4-4', 'M21 13v1a4 4 0 0 1-4 4H3'],
  camera: ['M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z', 'M12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  flag: ['M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z', 'M4 22v-7'],
  doc: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M8 13h8M8 17h8'],
  wrench: ['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'],
}

function BenefitIcon({ name }: { name: CampaignIcon }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON_PATHS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  )
}

function HeroImage({ campaign, children }: { campaign: Campaign; children?: React.ReactNode }) {
  return (
    <div className="relative pb-6">
      <div className="overflow-hidden rounded-[28px] border border-line bg-ground shadow-float">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={campaign.heroImage} alt={campaign.heroAlt} width={1376} height={1032} className={`aspect-[4/3] h-full w-full object-cover ${campaign.heroFocus === 'top' ? 'object-[50%_30%]' : ''}`} />
      </div>
      {children}
    </div>
  )
}

/** Phone screenshot. Images that carry their own bezel are shown as they are; plain screens get a frame. */
function PhoneShot({ phone, eager = false }: { phone: Campaign['phone']; eager?: boolean }) {
  if (phone.bezel) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={phone.src} alt={phone.alt} width={640} height={1337} loading={eager ? undefined : 'lazy'} className="h-auto w-[260px] drop-shadow-2xl sm:w-[300px]" />
  }
  return (
    <div className="w-[260px] rounded-[40px] bg-ink p-2.5 shadow-float sm:w-[300px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={phone.src} alt={phone.alt} width={780} height={1688} loading={eager ? undefined : 'lazy'} className="h-auto w-full rounded-[31px]" />
    </div>
  )
}

function PlanCards() {
  const free = [
    'Scheduling and repeat visits',
    'Online booking from your website or a link',
    'Estimates customers approve online, with deposits',
    'Checklists, notes and photos on every job',
    'Invoices with pay links; one monthly bill for repeat visits',
    'Phone app and web app',
  ]
  const team = [
    'Everything in Free, online booking included',
    'Logins for your technicians',
    'Best-route planning for the day’s stops',
    'Live technician map during working hours',
    'Customer texts: on the way, job done, invoice',
    'Your own business number, with missed-call voicemail as text',
    'QuickBooks Online sync',
  ]
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-extrabold">Free</h3>
          <p className="mt-1 text-[15px] text-muted"><span className="font-extrabold text-ink">$0</span> · one owner, free forever</p>
        </div>
        <CheckList items={free} />
      </div>
      <div className="flex flex-col gap-5 rounded-2xl border-2 border-brand-600 bg-white p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-extrabold">Team</h3>
          <p className="mt-1 text-[15px] text-muted">
            <span className="font-extrabold text-ink">${TEAM.monthly}/month</span> · {TEAM.seats} technicians included{EXTRA_SEAT_MONTHLY ? `, $${EXTRA_SEAT_MONTHLY} for each extra` : ''}
          </p>
        </div>
        <CheckList items={team} />
      </div>
    </div>
  )
}

export default function CampaignLanding({ slug }: { slug: string }) {
  const campaign = CAMPAIGNS[slug]
  if (!campaign) notFound()
  const signup = signupUrl(campaign)
  const demo = `${BOOK_CALL_URL}?utm_source=brochure&utm_medium=print&utm_campaign=${encodeURIComponent(campaign.campaign)}`
  const faq = [
    ...campaign.faq,
    {
      q: 'What is free, and what needs the Team plan?',
      a: `The Free plan is for one owner and includes scheduling, repeat visits, online booking, estimates, checklists and invoices with pay links (${FREE_MONTHLY_PAYMENTS} online payments a month). Team is $${TEAM.monthly} a month with ${TEAM.seats} technicians included, and adds unlimited online payments, technician logins, best-route planning, the live technician map, customer texts, a business number with missed-call voicemail as text, and QuickBooks Online sync. Every new account starts with ${TRIAL_DAYS} days of Team, with no card needed.`,
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faq)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: campaign.name, path: `/${campaign.slug}` }])) }} />

      <section className="overflow-hidden bg-white">
        <Container className="grid items-center gap-10 py-8 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <LanguageLinks slug={campaign.slug} current="en" />
            <Eyebrow>{campaign.eyebrow}</Eyebrow>
            <h1 className="max-w-[620px] text-[36px] font-extrabold leading-[1.06] tracking-[-1.2px] sm:text-[52px] sm:tracking-[-1.6px]">{campaign.headline}</h1>
            <Lead className="max-w-[570px] text-[18px] sm:text-[20px]">{campaign.sub}</Lead>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <Button href={signup} external>Start free — no card needed</Button>
              <Button href={demo} variant="secondary">Book a setup call</Button>
            </div>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 self-start text-[15px] font-bold text-ink hover:text-brand-700">
              <PhoneIcon /> Or call {PHONE_DISPLAY}
            </a>
            <ul className="flex flex-col gap-2 text-sm text-faint sm:flex-row sm:flex-wrap sm:gap-x-5">
              {['Free plan for solo owners', 'A real person helps you set up', 'A Florida company'].map((t) => (
                <li key={t} className="flex gap-1.5"><Check className="mt-[2px] text-brand-600" />{t}</li>
              ))}
            </ul>
          </div>
          <HeroImage campaign={campaign}>
            <div className="absolute bottom-0 left-4 right-4 rounded-2xl border border-line bg-white p-4 shadow-float sm:left-8 sm:right-auto sm:max-w-[300px]">
              <p className="text-sm font-bold leading-snug">{campaign.proof}</p>
            </div>
          </HeroImage>
        </Container>
      </section>

      <section className="border-y border-line bg-ground py-14 sm:py-20">
        <Container className="flex flex-col gap-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div className="flex flex-col gap-4">
              <Eyebrow>Less admin. More work done.</Eyebrow>
              <H2>Everything after the job belongs in the same place.</H2>
              <Lead>Servienza is a phone app for the field and a web app for the office, with a real person helping you get started.</Lead>
            </div>
            <CheckList items={['Scheduling and repeat visits', 'Customer notes, photos and documents', 'Estimates customers approve online', 'Invoices with secure payment links', 'QuickBooks Online sync (Team plan)']} />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {campaign.benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-2xl border border-line bg-white p-6">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <BenefitIcon name={benefit.icon} />
                </div>
                <h3 className="text-lg font-extrabold leading-snug">{benefit.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{benefit.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="order-2 flex justify-center lg:order-1">
            <PhoneShot phone={campaign.phone} />
          </div>
          <div className="order-1 flex flex-col gap-8 lg:order-2">
            <div className="flex flex-col gap-3">
              <Eyebrow>A normal day</Eyebrow>
              <H2>From the first stop to the last payment.</H2>
            </div>
            <ol className="grid gap-6">
              {campaign.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-extrabold text-white">{index + 1}</span>
                  <div>
                    <h3 className="font-extrabold">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div>
              <Button href={signup} external size="md">Try Servienza free</Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div className="flex flex-col gap-3">
            <Eyebrow>See the office side too</Eyebrow>
            <H2>{campaign.web.title}</H2>
            <Lead>{campaign.web.body}</Lead>
          </div>
          <Screenshot label={campaign.web.label} src={campaign.web.src} alt={campaign.web.alt} />
        </Container>
      </section>

      <section className="border-b border-line bg-ground py-14 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-[720px] flex-col gap-3">
            <Eyebrow>Plans</Eyebrow>
            <H2>Free if you work alone. Team when you add people.</H2>
          </div>
          <PlanCards />
          <p className="max-w-[820px] text-sm leading-relaxed text-faint">
            Every new account starts with {TRIAL_DAYS} days of Team, with no card needed. If you never add a card, you stay on Free and nothing is deleted. Standard card-processing fees apply when customers pay online.{' '}
            <Link href="/pricing" className="font-bold text-brand-700 underline underline-offset-2">See full pricing</Link>
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="flex flex-col gap-3">
            <Eyebrow>Questions before you start</Eyebrow>
            <H2>Built for the way small businesses work.</H2>
            <p className="text-[15px] leading-relaxed text-muted">
              Rather talk it through? Call <a href={PHONE_HREF} className="whitespace-nowrap font-bold text-ink underline underline-offset-2">{PHONE_DISPLAY}</a>.
            </p>
          </div>
          <Faq items={faq} />
        </Container>
      </section>

      <CtaBand title={`Try Servienza on your next ${campaign.jobNoun ? `${campaign.jobNoun} ` : ''}job.`} body={`Start with the free plan for one owner, or book a setup call and we’ll load your first customers with you. Every new account gets ${TRIAL_DAYS} days of Team to try with a crew.`} secondary="Book a setup call" />
    </>
  )
}

/**
 * Spanish and Portuguese versions, built only from the approved brochure copy. Shorter than the
 * English page on purpose: nothing here was translated outside the brochure review, apart from
 * the button labels and the note that the app itself is in English.
 */
export function CampaignLocalized({ slug, lang }: { slug: string; lang: string }) {
  const campaign = CAMPAIGNS[slug]
  if (!campaign || !isLang(lang)) notFound()
  const t = campaign.i18n[lang]
  const ui = CAMPAIGN_LOCALES[lang]
  const signup = signupUrl(campaign, lang)

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
      <Button href={signup} external>{ui.start}</Button>
      <Button href={PHONE_HREF} variant="secondary" external><PhoneIcon /> {ui.call} {PHONE_DISPLAY}</Button>
    </div>
  )

  return (
    <div lang={lang}>
      <section className="overflow-hidden bg-white">
        <Container className="grid items-center gap-10 py-8 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <LanguageLinks slug={campaign.slug} current={lang} />
            <Eyebrow>{ui.florida}</Eyebrow>
            <h1 className="max-w-[620px] text-[34px] font-extrabold leading-[1.08] tracking-[-1px] sm:text-[48px] sm:tracking-[-1.4px]">{t.headline}</h1>
            <Lead className="max-w-[570px] text-[18px] sm:text-[20px]">{t.sub}</Lead>
            {actions}
            <p className="text-sm text-faint">{ui.appNote}</p>
          </div>
          <HeroImage campaign={campaign} />
        </Container>
      </section>

      <section className="border-y border-line bg-ground py-14 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <ul className="space-y-3.5 text-[17px] leading-snug text-ink">
              {t.bullets.map((b) => (
                <li key={b} className="flex gap-3"><Check className="mt-[5px] text-brand-600" /><span>{b}</span></li>
              ))}
            </ul>
            <p className="text-[17px] leading-relaxed text-muted">{ui.setup}</p>
            <p className="rounded-2xl border border-brand-200 bg-brand-50 p-5 text-[17px] font-bold leading-snug text-brand-800">{ui.plan}</p>
            <p className="text-sm leading-relaxed text-faint">{t.footnote}</p>
          </div>
          <div className="flex justify-center">
            <PhoneShot phone={campaign.phone} />
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container className="flex flex-col items-start gap-6">
          <H2>{t.headline}</H2>
          {actions}
          <p className="text-sm text-faint">{ui.appNote}</p>
          <Link href={`/${campaign.slug}`} hrefLang="en" className="text-[15px] font-bold text-brand-700 underline underline-offset-2">{ui.english}</Link>
        </Container>
      </section>
    </div>
  )
}
