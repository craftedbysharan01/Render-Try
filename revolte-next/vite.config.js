import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the built site works from any folder on GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: '../next', emptyOutDir: true },
})
