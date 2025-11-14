import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config: split heavy vendor libraries into separate chunks to reduce
// the main bundle size and reduce chunk-size warnings.
export default defineConfig({
  plugins: [react()],
  server: { port: 3001 },
  build: {
    // increase the warning limit a bit (kB)
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id) return
          if (id.includes('node_modules')) {
            // put lottie-related code in its own chunk
            if (id.includes('lottie') || id.includes('lottie-web') || id.includes('lottie-react')) {
              return 'vendor_lottie'
            }
            // motion libraries
            if (id.includes('framer-motion') || id.includes('react-spring')) {
              return 'vendor_motion'
            }
            // UI helper libs
            if (id.includes('lucide-react') || id.includes('react-day-picker')) {
              return 'vendor_ui'
            }
            // default vendor chunk
            return 'vendor'
          }
        }
      }
    }
  }
})