import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5249', // Redireciona chamadas /api para o backend .NET (porta 5249)
        changeOrigin: true,
      },
    },
  },
})
