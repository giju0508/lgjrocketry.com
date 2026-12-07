import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { redirects } from './vercel.json'

// Mirror the exact project redirects locally, before the SPA fallback runs.
function projectRedirects(server) {
  const targets = new Map(redirects
    .filter(rule => rule.statusCode === 301)
    .map(rule => [rule.source, rule.destination]))
  server.middlewares.use((req, res, next) => {
    const [pathname] = req.url.split('?')
    const target = targets.get(pathname.replace(/\/$/, ''))
    if (!target) return next()
    res.writeHead(301, { Location: target + req.url.slice(pathname.length) })
    res.end()
  })
}

// https://vite.dev/config/
export default defineConfig({
  // Include route styles before the pre-rendered page becomes visible.
  build: { cssCodeSplit: false },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'project-redirects',
      configureServer: projectRedirects,
      configurePreviewServer: projectRedirects,
    },
  ],
})
