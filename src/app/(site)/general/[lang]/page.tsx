import type { Metadata } from 'next'
import { CampaignLocalized, campaignLangParams, campaignLocalizedMetadata } from '@/components/CampaignLanding'

// Spanish and Portuguese versions of this brochure page (/general/es, /general/pt).
export const dynamicParams = false
export function generateStaticParams() { return campaignLangParams() }
export function generateMetadata({ params }: { params: { lang: string } }): Metadata { return campaignLocalizedMetadata('general', params.lang) }
export default function Page({ params }: { params: { lang: string } }) { return <CampaignLocalized slug="general" lang={params.lang} /> }
