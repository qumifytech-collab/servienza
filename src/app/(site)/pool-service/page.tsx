import type { Metadata } from 'next'
import CampaignLanding, { campaignMetadata } from '@/components/CampaignLanding'

export const metadata: Metadata = campaignMetadata('pool-service')
export default function PoolServiceCampaignPage() { return <CampaignLanding slug="pool-service" /> }
