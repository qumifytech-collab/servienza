import type { Metadata } from 'next'
import { CampaignLocalized, campaignLangParams, campaignLocalizedMetadata } from '@/components/CampaignLanding'

// Spanish and Portuguese versions of this brochure page (/boat-service/es, /boat-service/pt).
export const dynamicParams = false
export function generateStaticParams() { return campaignLangParams() }
export function generateMetadata({ params }: { params: { lang: string } }): Metadata { return campaignLocalizedMetadata('boat-service', params.lang) }
export default function Page({ params }: { params: { lang: string } }) { return <CampaignLocalized slug="boat-service" lang={params.lang} /> }
