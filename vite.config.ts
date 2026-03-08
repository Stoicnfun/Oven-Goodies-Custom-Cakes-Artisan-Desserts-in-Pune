import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    server: {
      host: "0.0.0.0", // Replaced "::" with "0.0.0.0" for broader compatibility
      port: 8080,
      strictPort: true, // Prevents Vite from switching ports if 8080 is busy
      hmr: {
        overlay: false,
      },
    },
    // Removed componentTagger to "remove AI" and keep the build lean
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
      sourcemap: isDev, // Only generate sourcemaps in development for better performance
      minify: "esbuild", // Fast and efficient minification
      rollupOptions: {
        output: {
          // Manual chunking to improve loading speeds by splitting vendor code
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },
    },
    // Optimize dependency pre-bundling
    optimizeDeps: {
      include: ["react", "react-dom"],
    },
  };
});