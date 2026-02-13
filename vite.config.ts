import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import { checker } from 'vite-plugin-checker';

// Import the 'resolve' function from Node.js

// Get the absolute path of the current directory (where vite.config.ts resides)
const projectRootDir = resolve(__dirname);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Enable React support in Vite
    react(),
    checker({
      // Enable TypeScript checking during development
      typescript: true,
    }),
    // Tailwind CSS plugin to process styles
    tailwindcss(),
  ],

  server: {
    // Configure the development server with port 4000, auto open, and host.
    port: 4000,
    open: true,
    host: true,
    // We recommend setting a specific value rather than true to avoid exposing the source code to untrusted origins.
    // Enable CORS (Cross-Origin Resource Sharing) so you can make requests to other origins
    // cors: true,
  },

  preview: {
    // Specify preview server settings with port 4000.
    //allows you to preview your app as it would appear in production before actually deploying it
    //steps 1. vite build  2.vite preview
    port: 4000,
  },

  resolve: {
    // Define aliases to simplify import paths
    // Enables absolute imports from src directory
    alias: {
      // Alias '@' to the 'src' directory
      '@': resolve(projectRootDir, './src'),
    },
  },

  // Configuration for the build process (production build)
  // build: {
  /* Generate source maps for easier debugging in production (default: false)
    Cons: 1.Larger build size:
    2.Potentially revealing code: Source maps can expose your original source code, so you may not want to include them in production if you need to protect your intellectual property.*/
  //sourcemap: true,
  /* Use Terser for minifying your code. Terser is a fast and efficient minifier
    Cons: 1.Can complicate debugging: sometimes may complicate the debugging process in some cases.
    Build time: slightly increase the time it takes to build*/
  // minify: "terser",
  // },
});
