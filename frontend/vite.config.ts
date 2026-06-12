import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    host: true,
    fs: {
      // No permitir que Vite sirva archivos fuera de src (excluye _prototipo-original)
      deny: ['_prototipo-original/**'],
    },
  },
  optimizeDeps: {
    // Excluir el index.html del prototipo del escaneo de Vite
    entries: ['index.html'],
  },
})
