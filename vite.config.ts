import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/src/data/deep')) return 'curriculum-deep';
          if (id.includes('/src/data/expand')) return 'curriculum-expand';
          if (id.includes('/src/data/tracks')) return 'curriculum-core';
          return undefined;
        },
      },
    },
  },
});
