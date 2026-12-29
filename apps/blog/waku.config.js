/**
 * @fileoverview Waku configuration for the statically exported blog.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import react from '@vitejs/plugin-react';
import { defineConfig } from 'waku/config';
import vercel from './vercel.json' with { type: 'json' };

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export default defineConfig({
  distDir: 'build',
  // Vercel serves build/public directly, without server functions.
  unstable_adapter: 'waku/adapters/node',
  vite: {
    build: { manifest: process.env.ANALYZE === 'true' },
    plugins: [
      {
        name: 'blog-root-redirect',
        apply: 'serve',
        configureServer(server) {
          const root = vercel.redirects.find(rule => rule.source === '/');
          if (!root) return;

          server.middlewares.use(({ method, url = '' }, res, next) => {
            const isRoot = url === '/' || url.startsWith('/?');

            if (!isRoot || (method !== 'GET' && method !== 'HEAD')) {
              next();
              return;
            }

            res.writeHead(307, { Location: root.destination + url.slice(1) });
            res.end();
          });
        },
      },
      react({
        compiler: {
          panicThreshold: 'critical_errors',
        },
      }),
    ],
    resolve: { tsconfigPaths: true },
    server: {
      allowedHosts: process.env.allowedDevOrigins?.split(',') ?? [],
    },
  },
});
