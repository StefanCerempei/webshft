import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // două pagini: prima pagină și configuratorul de ofertă (/oferta/)
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        oferta: resolve(import.meta.dirname, 'oferta/index.html'),
      },
    },
  },
})
