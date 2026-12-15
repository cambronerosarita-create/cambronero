// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Mismo dominio que la web actual (sin www: es el que funciona hoy).
  site: 'https://gruascambronero.com',
  // URLs sin barra final (/contacto, no /contacto/), como en la web actual.
  // Con «file», Astro genera contacto.html y Netlify lo sirve en /contacto.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (pagina) => !/\/(gracias|404|trabajo-de-ejemplo)$/.test(pagina) }),
  ],
  // Las redirecciones de producción están en public/_redirects (las aplica Netlify).
  redirects: {
    '/inicio': '/',
    '/maquinaria': '/servicios',
    '/clientes': '/sectores',
  },
});
