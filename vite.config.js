import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Include route styles before the pre-rendered page becomes visible.
  build: { cssCodeSplit: false },
  plugins: [react(),
    tailwindcss()
  ],
})
