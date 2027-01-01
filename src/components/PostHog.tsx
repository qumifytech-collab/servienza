'use client'

import { useEffect } from 'react'
import { startPostHog } from '@/lib/posthog'

/**
 * Starts PostHog website analytics once per page load, on every page. Renders nothing.
 * Live site only, and not for visitors who opted out (see src/lib/posthog.ts).
 */
export default function PostHog() {
  useEffect(() => {
    startPostHog()
  }, [])
  return null
}
