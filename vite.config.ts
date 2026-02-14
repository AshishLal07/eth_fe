import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  
  // Base URL for GitHub Pages
  // For project pages: https://username.github.io/repo-name/
  // The base must match your repository name
  base: mode === 'production' ? '/eth_fe/' : '/',
  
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
