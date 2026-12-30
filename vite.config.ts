import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, 'studio'),
  publicDir: path.resolve(__dirname, 'public'),
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4173',
    },
  },
  build: {
    outDir: path.resolve(__dirname, 'dist-studio'),
    emptyOutDir: true,
  },
});

