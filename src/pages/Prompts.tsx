import { useCallback, useEffect, useMemo, useState } from 'react'

interface Entry {
  id: string
  t: string
  sid: string
  turn: number
  q: string
  a: string
  country: string
  city: string
}

const TOKEN_KEY = 'prompts-admin-token'

const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

/** Owner-only: every Ask Pranav prompt, grouped by visit. Not linked from anywhere. */
export function Prompts() {
  const [token, setToken] = useState(() => window.sessionStorage.getItem(TOKEN_KEY) ?? '')
  const [draft, setDraft] = useState('')
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [storage, setStorage] = useState('')
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex,nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const load = useCallback(async (t: string) => {
    try {
      const res = await fetch('/api/prompts', { headers: { Authorization: `Bearer ${t}` } })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setEntries(null)
        window.sessionStorage.removeItem(TOKEN_KEY)
        setToken('')
        setError(res.status === 401 ? 'Wrong token.' : json.error ?? 'Could not load.')
        return
      }
      window.sessionStorage.setItem(TOKEN_KEY, t)
      setError('')
      setStorage(json.storage)
      setEntries(json.prompts as Entry[])
    } catch {
      setError('Could not reach the server.')
    }
  }, [])

  useEffect(() => {
    if (token) void load(token)
  }, [token, load])

  const visits = useMemo(() => {
    if (!entries) return []
    const q = query.trim().toLowerCase()
    const map = new Map<string, Entry[]>()
    for (const e of entries) {
      if (q && !(e.q + ' ' + e.a).toLowerCase().includes(q)) continue
      const key = e.sid || e.id
      map.set(key, [...(map.get(key) ?? []), e])
    }
    return [...map.entries()].map(([sid, rows]) => ({
      sid,
      rows: rows.sort((a, b) => a.t.localeCompare(b.t)),
    }))
  }, [entries, query])

  if (!token || !entries) {
    return (
      <section className="gutter pt-16 pb-24 max-w-md">
        <h1 className="font-display text-4xl tracking-tight">Prompts</h1>
        <form
          className="mt-8 flex gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) setToken(draft.trim())
          }}
        >
          <input
            type="password"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Admin token"
            autoComplete="off"
            className="flex-1 bg-ink-2 border border-ink-3 rounded-md px-3 py-2 text-[15px] outline-none focus:border-ember-low"
          />
          <button className="px-4 py-2 rounded-md border border-ink-3 hover:border-ember-low transition">Open</button>
        </form>
        {error && <p className="mt-3 text-[14px] text-bone-mute">{error}</p>}
      </section>
    )
  }

  const today = new Date().toDateString()
  const todayCount = entries.filter((e) => new Date(e.t).toDateString() === today).length

  return (
    <section className="gutter pt-10 md:pt-16 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-[0.96]">Prompts</h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-bone-faint">
          <span>{entries.length} prompts</span>
          <span>{new Set(entries.map((e) => e.sid || e.id)).size} visits</span>
          <span>{todayCount} today</span>
          <button onClick={() => void load(token)} className="hover:text-bone transition">Refresh</button>
        </div>
      </div>
      {storage === 'memory' && (
        <p className="mt-4 text-[13px] text-bone-faint">
          Not connected to Redis, so these live in server memory and disappear on restart.
        </p>
      )}

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search prompts and replies"
        className="mt-8 w-full max-w-md bg-ink-2 border border-ink-3 rounded-md px-3 py-2 text-[15px] outline-none focus:border-ember-low"
      />

      <ul className="mt-8 space-y-4">
        {[...visits].reverse().map(({ sid, rows }) => {
          const first = rows[0]
          const place = [first.city, first.country].filter(Boolean).join(', ')
          return (
            <li key={sid} className="rounded-lg border border-ink-3 bg-ink-2 p-5">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] uppercase tracking-[0.16em] text-bone-faint">
                <span>{when(first.t)}</span>
                {place && <span>{place}</span>}
                <span>{rows.length} {rows.length === 1 ? 'message' : 'messages'}</span>
              </div>
              <div className="mt-4 space-y-4">
                {rows.map((r) => (
                  <div key={r.id}>
                    <p className="text-[16px] leading-[1.55] text-bone">{r.q}</p>
                    <details className="mt-1">
                      <summary className="cursor-pointer text-[13px] text-bone-faint hover:text-bone-mute">Reply</summary>
                      <p className="mt-2 whitespace-pre-wrap text-[14px] leading-[1.6] text-bone-mute">{r.a}</p>
                    </details>
                  </div>
                ))}
              </div>
            </li>
          )
        })}
        {visits.length === 0 && <li className="text-[15px] text-bone-faint">Nothing yet.</li>}
      </ul>
    </section>
  )
}
