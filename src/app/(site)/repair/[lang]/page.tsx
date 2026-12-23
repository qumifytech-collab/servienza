import type { Metadata } from 'next'
import { CampaignLocalized, campaignLangParams, campaignLocalizedMetadata } from '@/components/CampaignLanding'

// Spanish and Portuguese versions of this brochure page (/repair/es, /repair/pt).
export const dynamicParams = false
export function generateStaticParams() { return campaignLangParams() }
export function generateMetadata({ params }: { params: { lang: string } }): Metadata { return campaignLocalizedMetadata('repair', params.lang) }
export default function Page({ params }: { params: { lang: string } }) { return <CampaignLocalized slug="repair" lang={params.lang} /> }
