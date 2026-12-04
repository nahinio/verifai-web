import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Link previews need absolute URLs: a crawler reading og:image has no page to
 * resolve a relative path against. Vercel hands the production domain to the
 * build, so nothing has to be hard-coded here. Set SITE_URL to override, for
 * a custom domain or another host.
 */
const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  ''
).replace(/\/+$/, '')

function siteUrl() {
  return {
    name: 'verifai-site-url',
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, SITE_URL)
    },
  }
}

export default defineConfig({
  plugins: [react(), siteUrl()],
  server: { port: 5173 },
  build: { outDir: 'dist', assetsDir: 'assets' },
})
