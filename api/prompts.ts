// Owner-only: returns the saved Ask Pranav prompts.
// Required env var on Vercel: ADMIN_TOKEN (any long random string you choose).
import { readPrompts, usingRedis } from './_log'

export const config = { runtime: 'edge' }

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

export default async function handler(req: Request): Promise<Response> {
  const expected = process.env.ADMIN_TOKEN
  if (!expected) return json({ error: 'ADMIN_TOKEN is not set on the server' }, 500)

  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '')
  if (given.length !== expected.length || given !== expected) return json({ error: 'Unauthorized' }, 401)

  try {
    return json({ storage: usingRedis() ? 'redis' : 'memory', prompts: await readPrompts() })
  } catch {
    return json({ error: 'Could not read the log' }, 500)
  }
}
