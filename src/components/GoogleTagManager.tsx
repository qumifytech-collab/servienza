'use client'

import { useEffect } from 'react'
import { googleTagEnabled, loadGoogleTagManager } from '@/lib/googleTag'

/**
 * Loads the Google Tag Manager container once per page load, on every page. Renders nothing.
 * Live site only, and not for visitors who opted out (see src/lib/googleTag.ts).
 */
export default function GoogleTagManager() {
  useEffect(() => {
    if (googleTagEnabled()) loadGoogleTagManager()
  }, [])
  return null
}
