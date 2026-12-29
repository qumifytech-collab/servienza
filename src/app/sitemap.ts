import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { TRADES } from '@/content/trades'
import { COMPETITORS } from '@/content/competitors'
import { LANDINGS } from '@/content/landings'
import { allPosts } from '@/lib/blog'
import { CAMPAIGNS, CAMPAIGN_LANGS } from '@/content/campaigns'
import { SETUP_PAGES } from '@/content/setup'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })
  return [
    page('/', 1, 'weekly'),
    page('/features', 0.9),
    ...LANDINGS.map((l) => page(`/features/${l.slug}`, 0.8)),
    page('/pricing', 0.9),
    page('/industries', 0.8),
    ...TRADES.map((t) => page(`/industries/${t.slug}`, 0.8)),
    ...Object.values(CAMPAIGNS).map((c) => page(`/${c.slug}`, 0.85)),
    ...Object.values(CAMPAIGNS).flatMap((c) => CAMPAIGN_LANGS.map((l) => page(`/${c.slug}/${l}`, 0.6))),
    page('/compare', 0.7),
    ...COMPETITORS.map((c) => page(`/compare/${c.slug}`, 0.6)),
    page('/blog', 0.7, 'weekly'),
    ...allPosts().map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date((p.updated ?? p.date) + 'T12:00:00Z'), changeFrequency: 'monthly' as const, priority: 0.6 })),
    page('/book-a-call', 0.7),
    page('/setup', 0.8),
    ...SETUP_PAGES.map((p) => page(`/setup/${p.slug}`, 0.7)),
    page('/setup/es', 0.6),
    ...SETUP_PAGES.map((p) => page(`/setup/${p.slug}/es`, 0.6)),
    page('/support', 0.5),
    page('/privacy', 0.2, 'yearly'),
    page('/terms', 0.2, 'yearly'),
    page('/sms-opt-in', 0.2, 'yearly'),
    page('/delete-account', 0.2, 'yearly'),
  ]
}
