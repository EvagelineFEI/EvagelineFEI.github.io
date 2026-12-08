import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base './' so the built static site works seamlessly
// on BOTH user pages (https://EvagelineFEI.github.io/)
// and project pages (https://EvagelineFEI.github.io/<repo-name>/).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
