import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' -> relative asset URLs so the build works on GitHub Pages project subpaths
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
