import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Multi-page build: dist/index.html, dist/privacy-policy/index.html and
// dist/terms/index.html, so /privacy-policy/ and /terms/ are real pages.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Local dev: /api goes to the Django backend (pricing from the Control Center).
  server: {
    proxy: {
      '/api': { target: 'http://127.0.0.1:8000', changeOrigin: false },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy-policy/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
      },
    },
  },
})
