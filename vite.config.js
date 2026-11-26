import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves from a subfolder; Netlify and custom domains serve from root.
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
})
