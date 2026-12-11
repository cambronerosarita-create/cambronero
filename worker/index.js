// Punto de entrada del Worker de Cloudflare.
// Las páginas de la web (carpeta dist/, generada por Astro) las sirve Cloudflare directamente;
// este código solo se ejecuta para las rutas /api/* (ver run_worker_first en wrangler.jsonc).
import { enviarPresupuesto } from './presupuesto.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/presupuesto') {
      if (request.method !== 'POST') {
        return new Response('Método no permitido', { status: 405, headers: { Allow: 'POST' } });
      }
      return enviarPresupuesto(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
