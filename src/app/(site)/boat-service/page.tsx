import type { Metadata } from 'next'
import CampaignLanding, { campaignMetadata } from '@/components/CampaignLanding'

export const metadata: Metadata = campaignMetadata('boat-service')
export default function BoatServiceCampaignPage() { return <CampaignLanding slug="boat-service" /> }
