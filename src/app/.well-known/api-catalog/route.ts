import { apiCatalogDocument, jsonResponse } from '@/lib/agent'

export const dynamic = 'force-static'

/** /.well-known/api-catalog (RFC 9727) — points agents at /openapi.json. See src/lib/agent.ts. */
export function GET() {
  return jsonResponse(apiCatalogDocument(), 'application/linkset+json')
}
