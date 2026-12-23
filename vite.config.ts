import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Dev only: serve /api/* by running the SAME handlers that ship to Vercel,
// so the system prompt and the prompt log behave the same in dev.
function apiDev(env: Record<string, string>): Plugin {
  return {
    name: 'api-dev',
    configureServer(server) {
      for (const k of ['ANTHROPIC_API_KEY', 'ADMIN_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN']) {
        if (env[k]) process.env[k] ??= env[k]
      }
      for (const name of ['anthropic', 'prompts']) {
        server.middlewares.use(`/api/${name}`, async (req, res) => {
          try {
            const chunks: Buffer[] = []
            for await (const c of req) chunks.push(c as Buffer)
            const mod = await server.ssrLoadModule(`/api/${name}.ts`)
            const headers: Record<string, string> = { 'Content-Type': 'application/json' }
            if (req.headers.authorization) headers.authorization = String(req.headers.authorization)
            const request = new Request(`http://localhost/api/${name}`, {
              method: req.method,
              headers,
              body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
            })
            const response: Response = await mod.default(request)
            res.statusCode = response.status
            res.setHeader('Content-Type', response.headers.get('content-type') ?? 'application/json')
            res.end(Buffer.from(await response.arrayBuffer()))
          } catch (e) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: String(e) }))
          }
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), apiDev(env)],
  }
})
