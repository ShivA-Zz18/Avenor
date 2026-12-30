import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (
            id.includes('react-dom') ||
            /[\\/]node_modules[\\/]react[\\/]/.test(id) ||
            id.includes('scheduler')
          ) {
            return 'vendor-react';
          }
          if (id.includes('lenis')) {
            return 'vendor-lenis';
          }
          if (id.includes('@supabase') || id.includes('zod')) {
            return 'vendor-inquiry';
          }
          return undefined;
        },
      },
    },
  },
});
