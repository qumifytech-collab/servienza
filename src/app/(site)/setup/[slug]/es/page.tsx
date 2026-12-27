import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SetupLanding, { setupLanguageAlternates } from '@/components/SetupLanding'
import { SETUP_PAGES, SETUP_PAGE_BY_SLUG } from '@/content/setup'
import { localizeSetupPage } from '@/content/setupEs'
import { pageMetadata } from '@/lib/seo'

// Spanish versions of the ad pages (/setup/pool-service/es, /setup/lawn-care/es).
export const dynamicParams = false
export function generateStaticParams() { return SETUP_PAGES.map((p) => ({ slug: p.slug })) }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = SETUP_PAGE_BY_SLUG[params.slug]
  if (!p) return {}
  const es = localizeSetupPage(p, 'es')
  const meta = pageMetadata({ title: es.seoTitle, description: es.description, path: `/setup/${p.slug}/es` })
  return { ...meta, alternates: { ...meta.alternates, languages: setupLanguageAlternates(p.slug) } }
}

export default function SetupTradePageEs({ params }: { params: { slug: string } }) {
  const p = SETUP_PAGE_BY_SLUG[params.slug]
  if (!p) notFound()
  return <SetupLanding page={p} lang="es" />
}
