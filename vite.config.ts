import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Root everywhere except GitHub Pages, where the deploy workflow sets this to
  // the repository subpath.
  base: process.env.VITE_BASE ?? '/',
})
