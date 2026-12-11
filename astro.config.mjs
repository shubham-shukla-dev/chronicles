import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

function redirectRootToChronicles() {
  const middleware = (req, res, next) => {
    const pathname = (req.url ?? '').split('?')[0];
    if (pathname === '/' || pathname === '/index.html') {
      res.writeHead(302, { Location: '/chronicles/' });
      res.end();
      return;
    }
    next();
  };

  return {
    name: 'redirect-root-to-chronicles',
    enforce: 'post',
    configureServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
    configurePreviewServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
  };
}

export default defineConfig({
  site: 'https://shubham-shukla-dev.github.io',
  base: '/chronicles',
  output: 'static',
  vite: {
    plugins: [tailwindcss(), redirectRootToChronicles()],
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
