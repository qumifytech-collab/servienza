/**
 * Blog posts live as Markdown files in src/content/blog/<slug>.md with YAML front matter.
 * Add a file, it appears on /blog, in the sitemap and in the RSS feed; no code change needed.
 *
 * Front matter:
 *   title        — the H1 and <title>; also the phrase the post is meant to rank for
 *   description  — 1–2 sentences for <meta description> and the index card
 *   date         — YYYY-MM-DD, publication date
 *   updated      — YYYY-MM-DD, optional; shown and sent to Google when the post is revised
 *   trade        — optional slug from src/content/trades.ts; links the post to its trade page
 *   tags         — optional list, shown on the card
 *   draft        — true hides the post from the index, sitemap and feed (the URL still works)
 */
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export type Post = {
  slug: string
  title: string
  description: string
  date: string
  updated?: string
  trade?: string
  tags: string[]
  draft: boolean
  body: string
  readingMinutes: number
  /** First image in the body (site-relative), used for Open Graph / feed previews. */
  image?: string
}

const DIR = path.join(process.cwd(), 'src', 'content', 'blog')

/** YAML turns an unquoted 2026-12-01 into a Date; normalise either form to YYYY-MM-DD. */
function isoDay(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return String(v ?? '').slice(0, 10)
}

function read(file: string): Post {
  const slug = file.replace(/\.md$/, '')
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8')
  const { data, content } = matter(raw)
  const words = content.split(/\s+/).filter(Boolean).length
  const firstImage = content.match(/!\[[^\]]*\]\(([^)\s]+)/)?.[1]
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date: isoDay(data.date),
    updated: data.updated ? isoDay(data.updated) : undefined,
    trade: data.trade ? String(data.trade) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: Boolean(data.draft),
    body: content,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    image: data.image ? String(data.image) : firstImage,
  }
}

/** Published posts, newest first. */
export function allPosts(): Post[] {
  if (!fs.existsSync(DIR)) return []
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map(read)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): Post | null {
  const file = path.join(DIR, `${slug}.md`)
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(file)) return null
  return read(`${slug}.md`)
}

export function fmtDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
