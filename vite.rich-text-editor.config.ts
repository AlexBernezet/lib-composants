import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Entrée séparée « @cookies/ui/rich-text-editor » (ESM seulement), lancée après le build principal.
// Tiptap reste externe : c'est une dépendance optionnelle que le site installe s'il utilise l'éditeur.
// Les styles de l'éditeur sont dans le CSS principal (src/styles/rich-text-editor.css) ; les types viennent du build principal.
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: fileURLToPath(new URL('./src/rich-text-editor.ts', import.meta.url)),
      formats: ['es'],
      fileName: 'rich-text-editor',
    },
    rollupOptions: {
      external: ['vue', /^@tiptap\//],
    },
  },
})
