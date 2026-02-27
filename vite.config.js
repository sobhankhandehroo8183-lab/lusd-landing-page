import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
      protocolImports: true,
    }),
  ],
  define: {
    'process.env': {},
    global: 'globalThis',
  },
  resolve: {
    alias: {
      buffer: 'buffer',
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      external: ['eventemitter3'], // این خط رو اضافه کن
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'framer-motion'],
          web3: ['@web3-react/core', '@web3-react/injected-connector', 'ethers'],
        },
      },
    },
  },
})