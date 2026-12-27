import type { Metadata } from 'next'
import SetupLanding, { setupLanguageAlternates } from '@/components/SetupLanding'
import { SETUP_GENERAL } from '@/content/setup'
import { localizeSetupPage } from '@/content/setupEs'
import { pageMetadata } from '@/lib/seo'

// Spanish version of /setup. The text is in src/content/setupEs.ts.
const es = localizeSetupPage(SETUP_GENERAL, 'es')
const meta = pageMetadata({ title: es.seoTitle, description: es.description, path: '/setup/es' })
export const metadata: Metadata = { ...meta, alternates: { ...meta.alternates, languages: setupLanguageAlternates('') } }
export default function SetupPageEs() { return <SetupLanding page={SETUP_GENERAL} lang="es" /> }
