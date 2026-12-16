import { jsonResponse, openApiDocument } from '@/lib/agent'

export const dynamic = 'force-static'

/** /openapi.json — OpenAPI 3.1 description of the public endpoints. See src/lib/agent.ts. */
export function GET() {
  return jsonResponse(openApiDocument())
}
