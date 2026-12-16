import { jsonResponse, plansDocument } from '@/lib/agent'

export const dynamic = 'force-static'

/** /plans.json — plans, prices and trial terms as data, for AI agents. See src/lib/agent.ts. */
export function GET() {
  return jsonResponse(plansDocument())
}
