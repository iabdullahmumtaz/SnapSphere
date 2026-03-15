import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const apiUrl = process.env.VITE_API_URL || 'http://localhost:6021';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5021,
    strictPort: true,
    proxy: {
      '/api': { target: apiUrl, changeOrigin: true },
      '/uploads': { target: apiUrl, changeOrigin: true },
    },
  },
});
