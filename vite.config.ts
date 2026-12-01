import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 정적 빌드 (dist/) — Cloudflare Pages: build command `npm run build`, output `dist`
export default defineConfig({
  plugins: [react()],
})
