import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/codex_vibecoding_website/',
  plugins: [react(), tailwindcss()],
})
