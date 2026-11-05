import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function cosmosApiPlugin() {
  return {
    name: 'cosmos4tec-api-middleware',
    async configureServer(server) {
      const { default: apiApp } = await import('./server/app.js');
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/api')) {
          return apiApp(req, res, next);
        }
        return next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), cosmosApiPlugin()],
  css: {
    postcss: {
      plugins: [],
    },
  },
});
