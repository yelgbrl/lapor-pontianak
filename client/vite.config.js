import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Mengintegrasikan React dan Tailwind CSS ke dalam Vite.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
