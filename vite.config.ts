import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  
  // Base URL for GitHub Pages
  // If deploying to https://username.github.io/repo-name/, set base to '/repo-name/'
  // If using custom domain or root pages (https://username.github.io/), use '/'
  base: mode === 'production' ? '/' : '/',
  
  // Build optimizations for production
  build: {
    sourcemap: mode !== 'production',
    minify: mode === 'production' ? 'esbuild' : false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
        },
      },
    },
  },
  
  // Development server configuration
  server: {
    port: 3000,
    // Only use proxy in development
    ...(mode !== 'production' && {
      proxy: {
        "/api": {
          target: "http://localhost:8000",
          changeOrigin: true,
        },
      },
    }),
  },
}));
