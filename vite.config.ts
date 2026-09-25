import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  // Deploy sets BASE_PATH (e.g. "/aayi-general-corporate") so assets and the
  // router resolve under that subfolder; local dev stays at the root.
  base: process.env.BASE_PATH ? process.env.BASE_PATH.replace(/\/*$/, '/') : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
