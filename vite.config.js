import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isPreview }) => ({
  // Every page is its own HTML file, so preview should 404 on unknown URLs instead of serving the home page.
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
}))
