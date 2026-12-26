import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SetupLanding from '@/components/SetupLanding'
import { SETUP_PAGES, SETUP_PAGE_BY_SLUG } from '@/content/setup'
import { pageMetadata } from '@/lib/seo'

// One free-setup page per ad (/setup/pool-service, /setup/lawn-care). Add a page in src/content/setup.ts.
export const dynamicParams = false
export function generateStaticParams() { return SETUP_PAGES.map((p) => ({ slug: p.slug })) }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = SETUP_PAGE_BY_SLUG[params.slug]
  if (!p) return {}
  return pageMetadata({ title: p.seoTitle, description: p.description, path: `/setup/${p.slug}` })
}

export default function SetupTradePage({ params }: { params: { slug: string } }) {
  const p = SETUP_PAGE_BY_SLUG[params.slug]
  if (!p) notFound()
  return <SetupLanding page={p} />
}
