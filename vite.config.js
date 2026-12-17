import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vite dev injects styles through <style> tags. Keep the strict CSP in builds.
function devStyleCsp() {
  return {
    name: 'dev-style-csp',
    apply: 'serve',
    transformIndexHtml(html) {
      return html.replace("style-src 'self';", "style-src 'self' 'unsafe-inline';");
    }
  };
}

export default defineConfig({
  // Relative base so the built files work from any folder, including
  // GitHub Pages project sites.
  base: './',
  plugins: [vue(), devStyleCsp()],
  server: { host: '127.0.0.1', port: 4173 },
  preview: { host: '127.0.0.1', port: 4173 },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.js'],
    restoreMocks: true
  }
});
