import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Why the proxy exists:
// In development, React runs on :5173 and Express runs on :5000.
// The proxy makes calls to /api/* automatically forward to localhost:5000
// so we avoid CORS issues during local development.
// In production (Vercel), VITE_API_URL is set to point at the Render URL.

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
