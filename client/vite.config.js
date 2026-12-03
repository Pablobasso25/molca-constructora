import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// /desarrollos/<slug> (ficha de una obra) se sirve con desarrollo.html; /desarrollos sola es la grilla (index.html).
const fichaDeObra = () => {
  const rewrite = (req, _res, next) => {
    if (/^\/desarrollos\/[^/?]+/.test(req.url)) req.url = '/desarrollo.html'
    next()
  }
  return {
    name: 'ficha-de-obra',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [react(), fichaDeObra()],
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
