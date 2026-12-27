import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('node_modules')) return 'vendor';
          if (norm.includes('/src/data/w3Depth')) return 'curriculum-w3depth';
          if (norm.includes('/src/data/zeroStart')) return 'curriculum-zerostart';
          if (norm.includes('/src/data/reference')) return 'data-reference';
          if (norm.includes('/src/data/deep')) return 'curriculum-deep';
          if (norm.includes('/src/data/expand')) return 'curriculum-expand';
          if (norm.includes('/src/data/tracks')) return 'curriculum-core';
          if (
            norm.includes('/src/data/cheatsheets') ||
            norm.includes('/src/data/glossary') ||
            norm.includes('/src/data/projects')
          ) {
            return 'data-extras';
          }
          return undefined;
        },
      },
    },
  },
});
