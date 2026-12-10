/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Pasta do frontend, mesmo quando o Vite é chamado de outra pasta (ex.: a raiz do FinanceFlow).
const projectRoot = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, '')

  return {
    plugins: [react()],
    server: {
      port: 5173,
      strictPort: true,
      // Em desenvolvimento o front chama /api na mesma origem e o Vite repassa para a API,
      // então o backend não precisa de CORS.
      proxy: {
        '/api': {
          target: env.API_PROXY_TARGET || 'http://localhost:5274',
          changeOrigin: true,
        },
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      restoreMocks: true,
      unstubGlobals: true,
    },
  }
})
