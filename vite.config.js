import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,   // 👈 allows LAN access
    port: 5183    // 👈 optional: fix the port so it doesn't jump around
  }
})
