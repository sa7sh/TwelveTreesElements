import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SERVER_ENV_KEYS = ['RESEND_API_KEY', 'CONTACT_EMAIL', 'RESEND_FROM_EMAIL'] as const

function applyServerEnv(env: Record<string, string>) {
  for (const key of SERVER_ENV_KEYS) {
    if (env[key]) process.env[key] = env[key]
  }
}

async function handleContactApi(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const path = req.url?.split('?')[0]
  if (path !== '/api/contact') {
    next()
    return
  }

  if (req.method !== 'POST') {
    res.statusCode = 405
    res.setHeader('Allow', 'POST')
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ ok: false, error: 'Something went wrong. Please try again.' }))
    return
  }

  try {
    const chunks: Buffer[] = []
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    }

    const body = Buffer.concat(chunks)
    const host = req.headers.host ?? 'localhost'
    const request = new Request(`http://${host}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': req.headers['content-type'] ?? 'application/json',
      },
      body: body.length > 0 ? body : undefined,
    })

    const { POST } = await import('./api/contact.ts')
    const response = await POST(request)
    const text = await response.text()
    res.statusCode = response.status
    res.setHeader('Content-Type', response.headers.get('Content-Type') ?? 'application/json')
    res.end(text)
  } catch {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ ok: false, error: 'Something went wrong. Please try again.' }))
  }
}

function contactApiDevPlugin(): Plugin {
  return {
    name: 'contact-api-dev',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void handleContactApi(req, res, next)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  applyServerEnv(loadEnv(mode, process.cwd(), ''))

  return {
    plugins: [react(), tailwindcss(), contactApiDevPlugin()],
    define: {
      // Lets the SEO layer emit noindex on Vercel preview deployments.
      'import.meta.env.VITE_DEPLOY_ENV': JSON.stringify(process.env.VERCEL_ENV ?? ''),
    },
    ssr: {
      // Bundle browser-oriented packages into the prerender build.
      noExternal: ['gsap', 'lenis'],
    },
  }
})
