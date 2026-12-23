import type { Metadata } from 'next'
import { CampaignLocalized, campaignLangParams, campaignLocalizedMetadata } from '@/components/CampaignLanding'

// Spanish and Portuguese versions of this brochure page (/pool-service/es, /pool-service/pt).
export const dynamicParams = false
export function generateStaticParams() { return campaignLangParams() }
export function generateMetadata({ params }: { params: { lang: string } }): Metadata { return campaignLocalizedMetadata('pool-service', params.lang) }
export default function Page({ params }: { params: { lang: string } }) { return <CampaignLocalized slug="pool-service" lang={params.lang} /> }
