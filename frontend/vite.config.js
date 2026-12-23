import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { research, acceptedPapers, countWord } from './src/data/research.js'
import { validatePapers } from './src/data/validatePapers.js'
import { caseStudies } from './src/data/caseStudies.js'

const SITE = 'https://noor.is-a.dev'

// Keeps the paper count in index.html and the sitemap in step with the data files.
const portfolioData = () => ({
  name: 'portfolio-data',
  buildStart() {
    validatePapers(research, caseStudies, fileURLToPath(new URL('./public', import.meta.url)))
  },
  transformIndexHtml: (html) =>
    html
      .replaceAll('%PAPER_COUNT%', String(acceptedPapers.length))
      .replaceAll('%PAPER_WORD%', countWord(acceptedPapers.length)),
  generateBundle() {
    const routes = ['/', '/research', '/cv', ...Object.keys(caseStudies).map((slug) => `/projects/${slug}`)]
    const urls = routes.map((route) => `  <url><loc>${SITE}${route}</loc></url>`).join('\n')
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioData()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
