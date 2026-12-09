import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seo } from './seo.js'
import { LANGS, PATHS } from './src/i18n.js'

// Site pe mai multe pagini: fiecare folder are propriul index.html (data-page alege conținutul din src/pages.jsx).
// O pagină nouă = folder nou cu index.html (și unul în en/) + PATHS (src/i18n.js) + PAGES (src/pages.jsx)
// + SEO_PAGES (seo.js). Intrările de build se iau automat din PATHS. Paginile în engleză stau sub en/, cu același data-page.
export default defineConfig({
  plugins: [react(), seo()],
  build: {
    rollupOptions: {
      // un index.html pentru fiecare pagină și limbă din PATHS (src/i18n.js)
      input: Object.fromEntries(Object.entries(PATHS).flatMap(([key, p]) => LANGS.map((lang) => [
        `${lang}_${key}`, resolve(import.meta.dirname, `${p[lang].slice(1)}index.html`),
      ]))),
    },
  },
})
