import type { Metadata } from 'next'
import { CampaignLocalized, campaignLangParams, campaignLocalizedMetadata } from '@/components/CampaignLanding'

// Spanish and Portuguese versions of this brochure page (/landscaping/es, /landscaping/pt).
export const dynamicParams = false
export function generateStaticParams() { return campaignLangParams() }
export function generateMetadata({ params }: { params: { lang: string } }): Metadata { return campaignLocalizedMetadata('landscaping', params.lang) }
export default function Page({ params }: { params: { lang: string } }) { return <CampaignLocalized slug="landscaping" lang={params.lang} /> }
