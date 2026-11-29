import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'

// One self-contained HTML per version (JS and CSS inlined), for artifacts and Pages.
// Usage: VN=v1 npx vite build --config vite.art.config.js
const VN = process.env.VN || 'v1'
export default defineConfig({
  root: path.resolve(import.meta.dirname, 'v'),
  base: './',
  publicDir: false,
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: path.resolve(import.meta.dirname, 'art', VN),
    emptyOutDir: true,
    rollupOptions: { input: path.resolve(import.meta.dirname, 'v', `${VN}.html`) },
  },
})
