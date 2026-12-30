import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tauatech.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  // No Docker quem faz isto é o Caddy; aqui, só para testar o formulário com `npm run contato`.
  vite: { server: { proxy: { '/api/contato': { target: 'http://127.0.0.1:3001', changeOrigin: false } } } },
  // A data vem do dia da montagem. Na VPS o Docker só monta de novo quando algum arquivo muda.
  integrations: [sitemap({ lastmod: new Date() })],
});
