import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The dev server forwards API calls to the Express backend on port 3000
export default defineConfig({
  plugins: [react()],
  build: {
    // Performance: keep React/router in their own long-cached vendor file
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'react-hook-form']
        }
      }
    }
  },
  // Unit tests (Vitest + React Testing Library) – run with "npm test"
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    include: ['src/**/*.test.{js,jsx}'],
    css: false
  },
  server: {
    port: 5173,
    proxy: {
      '/api':  { target: 'http://localhost:3000', changeOrigin: true },
      '/auth': { target: 'http://localhost:3000', changeOrigin: true }
    }
  }
})
