import type { Metadata } from 'next'
import { APP_STORE_URL, PLAY_STORE_URL, SITE_NAME, SITE_TAGLINE, SITE_URL, SUPPORT_EMAIL, LEGAL_ENTITY } from './site'
import { FREE_PLAN_LIVE, PLANS } from '@/content/plans'

/** Per-page metadata with canonical + OG/Twitter filled in. */
export function pageMetadata(opts: { title: string; description: string; path: string; noIndex?: boolean }): Metadata {
  const url = `${SITE_URL}${opts.path}`
  const title = opts.title.includes(SITE_NAME) ? opts.title : `${opts.title} — ${SITE_NAME}`
  return {
    // absolute: the root layout's `%s — Servienza` template must not append the name a second time
    title: { absolute: title },
    description: opts.description,
    alternates: { canonical: url },
    robots: opts.noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      type: 'website',
      images: [{ url: `${SITE_URL}/og-image2.png`, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: 'summary_large_image', title, description: opts.description, images: [`${SITE_URL}/og-image2.png`] },
  }
}

export type FaqItem = { q: string; a: string }

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    legalName: LEGAL_ENTITY,
    url: SITE_URL,
    logo: `${SITE_URL}/og-image2.png`,
    description: SITE_TAGLINE,
    email: SUPPORT_EMAIL,
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: SUPPORT_EMAIL, availableLanguage: ['English'] }],
  }
}

/** SoftwareApplication with Offers — offers are only emitted for plans with a final price. */
export function softwareAppJsonLd() {
  const offers = PLANS.filter((p) => p.monthly > 0 || FREE_PLAN_LIVE).flatMap((p) => {
    const offer = (price: number, duration: 'P1M' | 'P1Y', unit: 'month' | 'year') => ({
      '@type': 'Offer',
      name: `${p.name} plan${p.monthly > 0 ? ` (${unit}ly)` : ''}`,
      price: String(price),
      priceCurrency: 'USD',
      description: `${p.seatsLabel}. ${p.includes.slice(0, 3).join(', ')}.`,
      url: `${SITE_URL}/pricing`,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: String(price),
        priceCurrency: 'USD',
        billingDuration: duration,
        unitText: unit,
      },
    })
    return p.annual ? [offer(p.monthly, 'P1M', 'month'), offer(p.annual, 'P1Y', 'year')] : [offer(p.monthly, 'P1M', 'month')]
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Field service management',
    operatingSystem: 'iOS, Android, Web',
    url: SITE_URL,
    installUrl: [APP_STORE_URL, PLAY_STORE_URL].filter(Boolean),
    description: SITE_TAGLINE,
    featureList: [
      'Scheduling and repeat jobs',
      'Drag-and-drop schedule board with double-booking warnings',
      'Online booking from your website or a shared link',
      'Best-route planning',
      'Technician phone app with checklists and photos',
      'Missed-call voicemail-to-text with your own business number',
      'Estimates with e-signature and deposits',
      'Invoicing with pay links (Stripe) and automatic reminders',
      'Service agreements with e-signature',
      'Customer records and documents',
      'Live technician map',
      'QuickBooks Online sync',
      'AI assistant that answers from your own data (early access)',
    ],
    ...(offers.length ? { offers } : {}),
  }
}

/** BlogPosting for /blog/[slug]. */
export function blogPostingJsonLd(p: { slug: string; title: string; description: string; date: string; updated?: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    url: `${SITE_URL}/blog/${p.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
    image: p.image ? `${SITE_URL}${p.image}` : `${SITE_URL}/og-image2.png`,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${SITE_URL}/og-image2.png` } },
  }
}

/** Render JSON-LD safely inside a server component. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
