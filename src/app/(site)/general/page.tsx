import type { Metadata } from 'next'
import CampaignLanding, { campaignMetadata } from '@/components/CampaignLanding'

export const metadata: Metadata = campaignMetadata('general')
export default function GeneralCampaignPage() { return <CampaignLanding slug="general" /> }
