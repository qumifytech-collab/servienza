/**
 * Machine-readable descriptions for AI agents acting for a buyer: what the plans cost and how to
 * ask for a setup call. Everything is generated from the same content files as the pages
 * (plans.ts, trades.ts), so it cannot drift from what a person reads on /pricing.
 *
 * Served at /plans.json, /openapi.json, /.well-known/openapi.json and /.well-known/api-catalog.
 * Only two operations are described, and both already exist for people: reading the plans and
 * sending the /book-a-call form. Nothing here signs anyone up or takes a payment.
 */
import { BOOK_CALL_URL, CAL_URL, ENTERPRISE_CALL_URL, SIGNUP_URL, SITE_NAME, SITE_TAGLINE, SITE_URL, SUPPORT_EMAIL, SUPPORT_HOURS } from './site'
import { ANNUAL_SAVING_PCT, ENTERPRISE, EXTRA_SEAT_ANNUAL, EXTRA_SEAT_MONTHLY, FREE_PLAN_LIVE, PLANS, TRIAL_DAYS } from '@/content/plans'
import { TRADES } from '@/content/trades'

/** Same choices the /book-a-call form offers. */
export const CALL_TIMES = ['Morning (8–11am)', 'Midday (11am–2pm)', 'Afternoon (2–6pm)', 'Any time — just call']
export const TEAM_SIZES = ['Just me', '2–3 people', '4–10 people', 'More than 10']

export function plansDocument() {
  return {
    product: SITE_NAME,
    description: SITE_TAGLINE,
    currency: 'USD',
    pricingPage: `${SITE_URL}/pricing`,
    plans: PLANS.filter((p) => p.monthly > 0 || FREE_PLAN_LIVE).map((p) => ({
      id: p.id === 'paid' ? 'team' : p.id,
      name: p.name,
      pricePerMonth: p.monthly,
      ...(p.annual ? { pricePerYear: p.annual, annualSavingPercent: ANNUAL_SAVING_PCT } : {}),
      usersIncluded: p.seats,
      usersLabel: p.seatsLabel,
      ...(p.monthly > 0 && EXTRA_SEAT_MONTHLY != null ? { extraSeatPerMonth: EXTRA_SEAT_MONTHLY, extraSeatPerYear: EXTRA_SEAT_ANNUAL } : {}),
      includes: p.includes,
      ...(p.locked ? { notIncluded: p.locked } : {}),
      ...(p.limits ? { fairUseLimits: p.limits } : {}),
      ...(p.footnote ? { note: p.footnote } : {}),
    })),
    enterprise: {
      name: ENTERPRISE.name,
      pricing: 'Custom. Quoted for the business after a call; there is no list price and no self-serve sign-up.',
      for: ENTERPRISE.tagline,
      includes: ['Everything in Team', ...ENTERPRISE.includes],
      talkToUs: `${SITE_URL}${ENTERPRISE_CALL_URL}`,
    },
    trial: {
      days: TRIAL_DAYS,
      plan: 'team',
      creditCardRequired: false,
      afterTrial: 'An account that never adds a card moves to the Free plan. Nothing is deleted and nobody is locked out.',
    },
    payments: 'Customers pay invoices by Stripe pay link. On the Team plan Servienza adds no fee on top of Stripe’s rate; on the Free plan it takes 1% of each online payment. Card details are not stored.',
    integrations: ['QuickBooks Online (customers and invoices; Team plan only)', 'Stripe (pay links on invoices)'],
    setup: 'A free 30-minute setup call with a person, including importing your customer list. No onboarding fee.',
    trades: TRADES.map((t) => ({ name: t.name, page: `${SITE_URL}/industries/${t.slug}` })),
    contract: 'None. Cancel any time; customers, jobs, invoices and payments export to spreadsheets.',
    startFree: SIGNUP_URL,
    requestSetupCall: `${SITE_URL}${BOOK_CALL_URL}`,
    ...(CAL_URL ? { bookSetupCallTime: CAL_URL } : {}),
    support: { email: SUPPORT_EMAIL, hours: SUPPORT_HOURS },
  }
}

export function openApiDocument() {
  return {
    openapi: '3.1.0',
    info: {
      title: `${SITE_NAME} public site API`,
      version: '1.0.0',
      summary: 'Read Servienza’s plans and ask for a free setup call.',
      description:
        `${SITE_TAGLINE} This description covers the two things a buyer’s assistant can do without an account: read the current plans and trial terms, and send the same setup-call request a person sends from ${SITE_URL}${BOOK_CALL_URL}. ` +
        `To start using the product, send the person to ${SIGNUP_URL} — sign-up verifies their own email and phone, so it cannot be completed on their behalf. A plain-text overview is at ${SITE_URL}/llms.txt.`,
      contact: { name: `${SITE_NAME} support`, email: SUPPORT_EMAIL, url: `${SITE_URL}/support` },
      termsOfService: `${SITE_URL}/terms`,
    },
    servers: [{ url: SITE_URL }],
    externalDocs: { description: 'Plain-text overview for AI assistants', url: `${SITE_URL}/llms.txt` },
    paths: {
      '/plans.json': {
        get: {
          operationId: 'getPlans',
          summary: 'Current plans, prices, trial terms, integrations and trades served',
          description: 'Read-only and public. No key needed. Generated from the same source as the pricing page.',
          responses: {
            '200': {
              description: 'Plans and trial terms',
              content: { 'application/json': { schema: { $ref: '#/components/schemas/Plans' } } },
            },
          },
        },
      },
      '/api/book-call': {
        post: {
          operationId: 'requestSetupCall',
          summary: 'Ask for a free 30-minute setup call',
          description:
            `Sends the same request as the form at ${SITE_URL}${BOOK_CALL_URL}. A person from Servienza phones the number given, ${SUPPORT_HOURS}. ` +
            'This is a request for a call back, not a booked time slot: bestTime is a preference. To see open times and book an exact slot, use ' + CAL_URL + ' instead. Only send it for a real business owner who has asked for the call, with their own name and phone number.',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { $ref: '#/components/schemas/SetupCallRequest' } } },
          },
          responses: {
            '202': {
              description: 'Request received',
              content: { 'application/json': { schema: { type: 'object', properties: { ok: { type: 'boolean' } }, required: ['ok'] } } },
            },
            '400': { description: 'Body was not JSON', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
            '422': { description: 'Name or phone missing, or the email is malformed', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
          },
        },
      },
    },
    components: {
      schemas: {
        SetupCallRequest: {
          type: 'object',
          required: ['name', 'phone'],
          properties: {
            name: { type: 'string', maxLength: 120, description: 'The owner’s name' },
            phone: { type: 'string', maxLength: 40, description: 'The number Servienza should call' },
            business: { type: 'string', maxLength: 160, description: 'Business name' },
            email: { type: 'string', format: 'email', maxLength: 160 },
            trade: { type: 'string', maxLength: 60, description: 'Kind of work', examples: [...TRADES.map((t) => t.name), 'Something else'] },
            teamSize: { type: 'string', maxLength: 40, description: 'People in the business, including the owner', examples: TEAM_SIZES },
            bestTime: { type: 'string', maxLength: 120, description: 'Preferred time for the call (US Eastern)', examples: CALL_TIMES },
            currentTool: { type: 'string', maxLength: 120, description: 'What they use today, e.g. paper, a spreadsheet, Jobber' },
            note: { type: 'string', maxLength: 2000 },
          },
        },
        Plans: {
          type: 'object',
          properties: {
            product: { type: 'string' },
            currency: { type: 'string' },
            plans: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string', enum: ['free', 'team'] },
                  name: { type: 'string' },
                  pricePerMonth: { type: 'number' },
                  pricePerYear: { type: 'number' },
                  usersIncluded: { type: 'integer' },
                  extraSeatPerMonth: { type: 'number' },
                  includes: { type: 'array', items: { type: 'string' } },
                  notIncluded: { type: 'array', items: { type: 'string' } },
                  fairUseLimits: { type: 'array', items: { type: 'string' } },
                },
              },
            },
            enterprise: {
              type: 'object',
              properties: { name: { type: 'string' }, pricing: { type: 'string' }, for: { type: 'string' }, includes: { type: 'array', items: { type: 'string' } }, talkToUs: { type: 'string', format: 'uri' } },
            },
            trial: {
              type: 'object',
              properties: { days: { type: 'integer' }, plan: { type: 'string' }, creditCardRequired: { type: 'boolean' }, afterTrial: { type: 'string' } },
            },
            integrations: { type: 'array', items: { type: 'string' } },
            startFree: { type: 'string', format: 'uri' },
            requestSetupCall: { type: 'string', format: 'uri' },
          },
        },
        Error: { type: 'object', properties: { ok: { type: 'boolean' }, error: { type: 'string' } } },
      },
    },
  }
}

/** RFC 9727 api-catalog: a linkset pointing at the API description. */
export function apiCatalogDocument() {
  return {
    linkset: [
      {
        anchor: `${SITE_URL}/plans.json`,
        'service-desc': [{ href: `${SITE_URL}/openapi.json`, type: 'application/vnd.oai.openapi+json' }],
        'service-doc': [{ href: `${SITE_URL}/llms.txt`, type: 'text/plain' }],
      },
    ],
  }
}

const CORS = { 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=3600' }

export function jsonResponse(data: unknown, contentType = 'application/json') {
  return new Response(JSON.stringify(data, null, 2), { headers: { 'content-type': `${contentType}; charset=utf-8`, ...CORS } })
}
