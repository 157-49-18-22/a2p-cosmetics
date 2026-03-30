import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Re-scan for newly installed dependencies like lucide-react
  plugins: [react()],
})
