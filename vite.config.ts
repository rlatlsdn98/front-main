import { fileURLToPath, URL } from 'node:url'
import vueDevTools from 'vite-plugin-vue-devtools'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const backendProxy = {
  target: 'http://127.0.0.1:8080',
  changeOrigin: false,
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  server: {
    port:5173,
    strictPort: true,
    proxy: {
      "/api": backendProxy,
      "/oauth2": backendProxy,
      "/login/oauth2": backendProxy,
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
