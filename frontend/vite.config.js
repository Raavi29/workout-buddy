import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dev server proxies /api calls to the Express backend on :4000, so the
// frontend can fetch('/api/workouts') with no CORS fuss during development.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
