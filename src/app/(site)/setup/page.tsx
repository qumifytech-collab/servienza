import type { Metadata } from 'next'
import SetupLanding from '@/components/SetupLanding'
import { SETUP_GENERAL } from '@/content/setup'
import { pageMetadata } from '@/lib/seo'

// Everything the free setup call covers, with the booking form on the page.
export const metadata: Metadata = pageMetadata({ title: SETUP_GENERAL.seoTitle, description: SETUP_GENERAL.description, path: '/setup' })
export default function SetupPage() { return <SetupLanding page={SETUP_GENERAL} /> }
