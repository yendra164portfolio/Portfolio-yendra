import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const isVercel = Boolean(process.env.VERCEL)

export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/Portfolio-yendra/' : '/',
  plugins: [react(), tailwindcss(), ...(isVercel ? [] : [cloudflare()])],
  build: isVercel ? { outDir: 'dist/client', emptyOutDir: true } : undefined,
  server: { port: 5360, strictPort: false },
})
