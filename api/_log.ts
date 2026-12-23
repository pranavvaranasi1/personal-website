// Server-only prompt log. Stores each Ask Pranav exchange in Redis (Upstash via
// the Vercel Marketplace: KV_REST_API_URL / KV_REST_API_TOKEN). With no Redis
// configured (local dev) it falls back to memory so the flow can still be tested.
export interface PromptEntry {
  id: string
  t: string // ISO timestamp
  sid: string // anonymous per-visit session id, set by the browser
  turn: number // how many user messages in this conversation so far
  q: string // the visitor's message
  a: string // the twin's reply
  country: string
  city: string
}

const KEY = 'ask:prompts'
const MAX_KEPT = 5000

const url = () => process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
const token = () => process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN

const g = globalThis as unknown as { __askLog?: string[] }
const mem = (g.__askLog ??= [])

export const usingRedis = () => Boolean(url() && token())

async function redis(args: (string | number)[]): Promise<unknown> {
  const res = await fetch(url()!, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  if (!res.ok) throw new Error(`redis ${res.status}`)
  return (await res.json()).result
}

export async function logPrompt(entry: PromptEntry): Promise<void> {
  const row = JSON.stringify(entry)
  if (!usingRedis()) {
    mem.unshift(row)
    mem.length = Math.min(mem.length, MAX_KEPT)
    return
  }
  await redis(['LPUSH', KEY, row])
  await redis(['LTRIM', KEY, 0, MAX_KEPT - 1])
}

export async function readPrompts(limit = 1000): Promise<PromptEntry[]> {
  const rows = usingRedis() ? ((await redis(['LRANGE', KEY, 0, limit - 1])) as string[]) : mem.slice(0, limit)
  return rows.map((r) => JSON.parse(r) as PromptEntry)
}
