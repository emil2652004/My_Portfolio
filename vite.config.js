import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  // Canonical origin used for SEO / social tags. Set VITE_SITE_URL, or let Vercel's
  // production-domain variable provide it. Empty => tags fall back to root-relative URLs.
  const siteUrl = (
    env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  ).replace(/\/$/, '')

  return {
    plugins: [
      react(),
      {
        // Fills %SITE_URL% in index.html and emits robots.txt + sitemap.xml.
        name: 'site-url-seo',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
          })
          if (siteUrl) {
            this.emitFile({
              type: 'asset',
              fileName: 'sitemap.xml',
              source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`,
            })
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          // three.js is large but lazy-loaded (hero only, after first paint); its own long-cached chunk.
          manualChunks: (id) => (id.includes('node_modules/three/') ? 'three' : undefined),
        },
      },
      chunkSizeWarningLimit: 600, // the lazy three.js chunk is ~530 kB minified (~130 kB gzip)
    },
    server: {
      open: true, // Automatically open browser when server starts
      port: 5173,
      // In dev, forward the contact form to the local Express server (`npm run server`).
      proxy: { '/api': 'http://localhost:3001' },
    },
  }
})
