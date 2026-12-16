import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { readFileSync } from 'fs'

// `vite preview` serves the production build with the same security headers as Vercel,
// so CSP breakage (like the 3D room's worker being blocked) shows up before deploying.
const vercelHeaders = (): Record<string, string> => {
  try {
    const config = JSON.parse(readFileSync(path.resolve(__dirname, 'vercel.json'), 'utf8'))
    const all = config.headers?.find((h: { source: string }) => h.source === '/(.*)')?.headers ?? []
    return Object.fromEntries(all.map((h: { key: string; value: string }) => [h.key, h.value]))
  } catch {
    return {}
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  preview: {
    headers: vercelHeaders(),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // three.js chunk (lazy-loaded) is ~1MB raw; that's expected
    chunkSizeWarningLimit: 1200,
    // No manualChunks: broad `id.includes('react')` matching pulled recharts into the
    // initial bundle. Automatic splitting keeps heavy libs in their lazy route chunks.
  },
})


