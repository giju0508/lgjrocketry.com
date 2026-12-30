import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { redirects } from './vercel.json'

// Mirror the exact project redirects locally, before the SPA fallback runs.
function projectRedirects(server) {
  const targets = new Map(redirects
    .map(rule => [rule.source, rule]))
  server.middlewares.use((req, res, next) => {
    const [pathname] = req.url.split('?')
    const target = targets.get(pathname.replace(/\/$/, ''))
    if (!target) return next()
    res.writeHead(target.statusCode ?? 308, { Location: target.destination + req.url.slice(pathname.length) })
    res.end()
  })
}

// https://vite.dev/config/
export default defineConfig({
  build: {
    // Include route styles before the pre-rendered page becomes visible.
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        // Keep the renderer and core separate, both behind the viewer's dynamic import.
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core'
          if (id.endsWith('/three/build/three.module.js')) return 'three-webgl'
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'project-redirects',
      configureServer: projectRedirects,
      configurePreviewServer(server) {
        projectRedirects(server)
        // Vite rewrites unknown routes to the prerendered homepage before post hooks.
        const notFound = readFileSync(new URL('./dist/404.html', import.meta.url))
        return () => server.middlewares.use((req, res, next) => {
          const path = req.originalUrl.split('?')[0]
          if (req.url !== '/index.html' || path === '/' || path === '/index.html') return next()
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(notFound)
        })
      },
    },
  ],
})
