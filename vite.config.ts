import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/', // use '/repo-name/' if the repo is not yourusername.github.io
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1200 },
});