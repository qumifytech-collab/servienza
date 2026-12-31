import { ENTERPRISE_CALL_URL, SITE_NAME, SITE_TAGLINE, SITE_URL, SUPPORT_EMAIL } from '@/lib/site'
import { ENTERPRISE, FREE_PLAN_LIVE, PLANS, TRIAL_DAYS, formatPrice } from '@/content/plans'
import { TRADES } from '@/content/trades'
import { FEATURES } from '@/content/features'
import { LANDINGS } from '@/content/landings'
import { COMPETITORS } from '@/content/competitors'
import { allPosts } from '@/lib/blog'

export const dynamic = 'force-static'

/**
 * /llms.txt — a plain-text summary for AI assistants and answer engines, generated from the same
 * content files as the pages so it never goes stale. See https://llmstxt.org.
 */
export function GET() {
  const plans = PLANS.filter((p) => p.monthly > 0 || FREE_PLAN_LIVE)
    .map((p) => `- ${p.name}: ${p.monthly === 0 ? 'free forever' : `${formatPrice(p.monthly)}/month${p.annual ? ` or ${formatPrice(p.annual)}/year (20% off)` : ''}`} — ${p.seatsLabel}. Includes: ${p.includes.join('; ')}.${p.limits ? ' Fair-use limits: ' + p.limits.join('; ') + '.' : ''}`)
    .join('\n')
  const trades = TRADES.map((t) => `- [${t.name}](${SITE_URL}/industries/${t.slug}): ${t.hook}`).join('\n')
  const features = FEATURES.map((f) => `- **${f.eyebrow}** — ${f.answer}`).join('\n')
  const posts = allPosts().map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join('\n')
  const compares = [`- [Servienza compared with other field-service software](${SITE_URL}/compare): Jobber, Housecall Pro, Skimmer, ServiceM8, Workiz, FieldPulse, Service Fusion, pool, lawn, pest and cleaning specialists, and invoice apps`].concat(COMPETITORS.map((c) => `- [Servienza vs ${c.name}](${SITE_URL}/compare/${c.slug})`)).join('\n')

  const body = `# ${SITE_NAME}

> ${SITE_TAGLINE}

Servienza is field-service software for owner-operators and small crews: pool service, landscaping, pet grooming, handyman, HVAC, plumbing, cleaning, pest control, electrical, painting and in-home beauty. It is a phone app (iPhone and Android) for the field and a web app for the office. Customers never need an app: they approve estimates, sign agreements and pay invoices from a text or email link. Setup is done with the customer on a call, including importing their customer list. The owner-only plan is free forever; the Team plan has a ${TRIAL_DAYS}-day free trial, no credit card. Cancel any time, export everything.

## Pricing
${plans}
- ${ENTERPRISE.name}: custom pricing for larger businesses, quoted after a call (${SITE_URL}${ENTERPRISE_CALL_URL}). Everything in Team, plus: ${ENTERPRISE.includes.join('; ')}.
Card payments go through Stripe pay links; on Team Servienza adds no fee on top of Stripe's rate (the Free plan carries a 1% Servienza fee and 30 online payments a month). No contract. Extra technician seats on the paid plan: $25/month each. When a trial ends without payment the account moves to the Free plan; nothing is deleted.

## What it does
${features}

## Trades
${trades}

## Comparisons
${compares}

## Articles
${posts}

## Key pages
- [Home](${SITE_URL}/)
- [Features](${SITE_URL}/features)
${LANDINGS.map((l) => `- [${l.name}](${SITE_URL}/features/${l.slug}): ${l.description}`).join('\n')}
- [Pricing](${SITE_URL}/pricing)
- [Support](${SITE_URL}/support)
- [Privacy](${SITE_URL}/privacy) · [Terms](${SITE_URL}/terms) · [SMS policy](${SITE_URL}/sms-opt-in)

## For AI agents
- [Plans as JSON](${SITE_URL}/plans.json): prices, trial terms, integrations and trades, generated from the pricing page's source
- [OpenAPI description](${SITE_URL}/openapi.json): read the plans, or send a setup-call request (name and phone required; a person calls back)
- Starting an account is done by the owner at https://app.servienza.com/signup — it verifies their email and phone

## Contact
- Email: ${SUPPORT_EMAIL}
- App: https://app.servienza.com
`
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
