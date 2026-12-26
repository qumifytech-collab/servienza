'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { META_PIXEL_ID, metaPixelEnabled, metaTrack, scrubFormFieldsFromUrl } from '@/lib/metaPixel'

/**
 * Loads the Meta Pixel once and records one PageView per page, including page changes that
 * happen without a reload. Renders nothing. Runs on the live site only (see src/lib/metaPixel.ts).
 *
 * This is Meta's base code, with two changes: autoConfig is switched off before init, so the
 * pixel does not collect button clicks or page details on its own, and its own page-change
 * tracking is switched off because the effect below sends PageView (otherwise each would count twice).
 */
function loadPixel() {
  /* eslint-disable */
  const w = window as any
  if (w.fbq) return
  const n: any = (w.fbq = function () {
    n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
  })
  if (!w._fbq) w._fbq = n
  n.push = n
  n.loaded = true
  n.version = '2.0'
  n.queue = []
  n.disablePushState = true
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
  w.fbq('set', 'autoConfig', false, META_PIXEL_ID)
  w.fbq('init', META_PIXEL_ID)
  /* eslint-enable */
}

export default function MetaPixel() {
  const pathname = usePathname()
  useEffect(() => {
    if (!metaPixelEnabled()) return
    scrubFormFieldsFromUrl()
    loadPixel()
    metaTrack('PageView')
  }, [pathname])
  return null
}
