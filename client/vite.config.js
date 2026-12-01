import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // desarrollo.html es la ficha de cada obra (ver src/landing/main.jsx)
      input: { main: 'index.html', desarrollo: 'desarrollo.html' }
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
})
