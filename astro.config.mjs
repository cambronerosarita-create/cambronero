// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Mismo dominio que la web actual (sin www: es el que funciona hoy).
  site: 'https://gruascambronero.com',
  integrations: [sitemap()],
  redirects: {
    // /inicio es un duplicado de la portada en la web actual.
    '/inicio': '/',
  },
});
