import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seo } from './seo.js'

// Site pe mai multe pagini: fiecare folder are propriul index.html (data-page alege conținutul din src/pages.jsx).
// O pagină nouă = folder nou cu index.html (și unul în en/) + intrări aici + în PAGES + în PATHS (src/i18n.js)
// + în SEO_PAGES (seo.js). Paginile în engleză stau sub en/, cu același data-page.
export default defineConfig({
  plugins: [react(), seo()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        servicii: resolve(import.meta.dirname, 'servicii/index.html'),
        proiecte: resolve(import.meta.dirname, 'proiecte/index.html'),
        crm: resolve(import.meta.dirname, 'crm/index.html'),
        proces: resolve(import.meta.dirname, 'proces/index.html'),
        preturi: resolve(import.meta.dirname, 'preturi/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
        oferta: resolve(import.meta.dirname, 'oferta/index.html'),
        playground: resolve(import.meta.dirname, 'playground/index.html'),
        termeni: resolve(import.meta.dirname, 'termeni/index.html'),
        despre: resolve(import.meta.dirname, 'despre/index.html'),
        en_acasa: resolve(import.meta.dirname, 'en/index.html'),
        en_servicii: resolve(import.meta.dirname, 'en/services/index.html'),
        en_proiecte: resolve(import.meta.dirname, 'en/projects/index.html'),
        en_crm: resolve(import.meta.dirname, 'en/crm/index.html'),
        en_proces: resolve(import.meta.dirname, 'en/process/index.html'),
        en_preturi: resolve(import.meta.dirname, 'en/pricing/index.html'),
        en_contact: resolve(import.meta.dirname, 'en/contact/index.html'),
        en_oferta: resolve(import.meta.dirname, 'en/quote/index.html'),
        en_playground: resolve(import.meta.dirname, 'en/playground/index.html'),
        en_despre: resolve(import.meta.dirname, 'en/about/index.html'),
        en_termeni: resolve(import.meta.dirname, 'en/terms/index.html'),
      },
    },
  },
})
