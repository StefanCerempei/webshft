import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seo } from './seo.js'

// Site pe mai multe pagini: fiecare folder are propriul index.html (data-page alege conținutul din src/pages.jsx).
// O pagină nouă = folder nou cu index.html + intrare aici + intrare în PAGES + intrare în SEO_PAGES (seo.js).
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
        termeni: resolve(import.meta.dirname, 'termeni/index.html'),
        despre: resolve(import.meta.dirname, 'despre/index.html'),
      },
    },
  },
})
