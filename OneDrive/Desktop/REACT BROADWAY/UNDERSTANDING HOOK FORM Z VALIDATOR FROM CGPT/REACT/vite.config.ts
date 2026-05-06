import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    // Prevent "Invalid hook call" from duplicate React copies
    dedupe: ['react', 'react-dom'],
  },
  plugins: [
    react(),
    tailwindcss()
  ],
})
