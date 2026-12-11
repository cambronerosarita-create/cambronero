// Punto de entrada del Worker de Cloudflare.
// Atiende el formulario (/api/presupuesto) y sirve el resto de la web desde dist/ (generada por Astro).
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

    const respuesta = await env.ASSETS.fetch(request);

    // La dirección provisional (….workers.dev) no debe aparecer en buscadores:
    // la buena es gruascambronero.com.
    if (new URL(request.url).hostname.endsWith('.workers.dev')) {
      const conCabecera = new Response(respuesta.body, respuesta);
      conCabecera.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return conCabecera;
    }
    return respuesta;
  },
};
