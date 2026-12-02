import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@shared': fileURLToPath(new URL('../shared', import.meta.url)) },
  },
  server: {
    port: 5173,
    // Keep the browser's Host header: the admin API rejects writes whose Origin doesn't match it.
    // (The string shorthand would rewrite Host to localhost:8787.)
    proxy: { '/api': { target: 'http://localhost:8787', changeOrigin: false } },
  },
  build: { chunkSizeWarningLimit: 900 },
})
