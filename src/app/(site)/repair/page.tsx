import type { Metadata } from 'next'
import CampaignLanding, { campaignMetadata } from '@/components/CampaignLanding'

export const metadata: Metadata = campaignMetadata('repair')
export default function RepairCampaignPage() { return <CampaignLanding slug="repair" /> }
