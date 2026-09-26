import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import viteCompression from 'vite-plugin-compression'
import { defineConfig } from 'vite'

const compressionPlugin = (viteCompression as any).default || viteCompression

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    compressionPlugin({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024,
    }),
    compressionPlugin({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 1024,
    }),
  ],
  server: {
    allowedHosts: true,
  },
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/react-router-dom/')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/framer-motion/')) {
            return 'framer-motion';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'lucide-react';
          }
        },
      },
    },
  },
})