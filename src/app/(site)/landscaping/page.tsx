import type { Metadata } from 'next'
import CampaignLanding, { campaignMetadata } from '@/components/CampaignLanding'

export const metadata: Metadata = campaignMetadata('landscaping')
export default function LandscapingCampaignPage() { return <CampaignLanding slug="landscaping" /> }
