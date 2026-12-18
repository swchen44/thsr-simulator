import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { api } from './server/api.mjs'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    react(),
    mode !== 'pages' && {
      name: 'thsr-data',
      configureServer(server) {
        server.middlewares.use(api)
      },
      configurePreviewServer(server) {
        server.middlewares.use(api)
      },
    },
  ],
  build: { outDir: mode === 'pages' ? 'dist-pages' : 'dist', chunkSizeWarningLimit: 700 },
}))
