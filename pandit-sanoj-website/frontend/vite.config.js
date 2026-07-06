import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves the site at /astrologer/ (must equal the repo name).
  // If the repo is ever renamed, change this to '/<new-repo-name>/'.
  base: process.env.NODE_ENV === 'production' ? '/astrologer/' : '/',
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Local development: /api calls go to the local Node backend
      '/api': 'http://localhost:5000'
    }
  }
});
