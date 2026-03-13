// vite.config.ts
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // @ теперь указывает на папку src
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
