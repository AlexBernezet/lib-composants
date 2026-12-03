import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Playground : serveur de dev (npm run dev) et site statique publié sur GitHub Pages (npm run build:playground).
// PLAYGROUND_BASE : chemin sous lequel le site est servi ('/lib-composants/' sur GitHub Pages).
export default defineConfig({
  root: 'playground',
  base: process.env.PLAYGROUND_BASE ?? '/',
  build: {
    outDir: '../dist-playground',
    emptyOutDir: true,
  },
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
