import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* A visible build stamp, so anyone testing can tell at a glance whether their
   device is showing the latest deploy or a cached copy. */
const BUILD = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'

export default defineConfig({
  plugins: [react()],
  define: { __BUILD__: JSON.stringify(BUILD) },
  server: { port: 5173, open: false },
  build: { outDir: 'dist', sourcemap: false },
})
