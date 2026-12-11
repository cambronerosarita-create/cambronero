// Formulario de presupuesto. Cloudflare Pages ejecuta este archivo cuando el formulario
// se envía a /api/presupuesto (método POST).
//
// Variables que hay que configurar en Cloudflare (Settings → Variables and Secrets):
//   RESEND_API_KEY  (secreta) clave de la API de Resend.
//   FORM_TO         dirección que recibe las solicitudes, p. ej. trafico@gruascambronero.com
//   FORM_FROM       remitente verificado en Resend, p. ej. «Web Cambronero <web@gruascambronero.com>»

const CAMPOS = {
  nombre: { etiqueta: 'Nombre', obligatorio: true, max: 120 },
  empresa: { etiqueta: 'Empresa', max: 120 },
  telefono: { etiqueta: 'Teléfono', max: 40 },
  email: { etiqueta: 'Correo', max: 200 },
  servicio: { etiqueta: 'Servicio', max: 120 },
  lugar: { etiqueta: 'Lugar de la maniobra', max: 200 },
  fecha: { etiqueta: 'Fecha prevista', max: 60 },
  mensaje: { etiqueta: 'Mensaje', obligatorio: true, max: 5000 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function onRequestPost({ request, env }) {
  const quiereJson = (request.headers.get('accept') || '').includes('application/json');
  const responder = (ok, mensaje, estado = ok ? 200 : 400) => {
    if (quiereJson) return Response.json({ ok, mensaje }, { status: estado });
    const destino = ok ? '/gracias' : `/contacto?error=${encodeURIComponent(mensaje)}#formulario`;
    return Response.redirect(new URL(destino, request.url), 303);
  };

  let form;
  try {
    form = await request.formData();
  } catch {
    return responder(false, 'No se han podido leer los datos del formulario.');
  }

  // Campo trampa: los visitantes no lo ven, los robots lo rellenan. Se finge éxito.
  if ((form.get('web') || '').toString().trim() !== '') return responder(true, 'ok');

  const datos = {};
  for (const [campo, regla] of Object.entries(CAMPOS)) {
    const valor = (form.get(campo) || '').toString().trim().slice(0, regla.max);
    if (regla.obligatorio && !valor) return responder(false, `Falta el campo «${regla.etiqueta}».`);
    datos[campo] = valor;
  }
  if (!datos.telefono && !datos.email) return responder(false, 'Déjanos un teléfono o un correo para contestarte.');
  if (datos.email && !EMAIL_RE.test(datos.email)) return responder(false, 'El correo no parece válido.');
  if (form.get('privacidad') !== 'si') return responder(false, 'Tienes que aceptar la política de privacidad.');

  if (!env.RESEND_API_KEY || !env.FORM_TO || !env.FORM_FROM) {
    console.error('Faltan variables de entorno del formulario');
    return responder(false, 'El formulario no está disponible ahora. Llámanos por teléfono.', 500);
  }

  const filas = Object.entries(CAMPOS)
    .filter(([campo]) => datos[campo])
    .map(([campo, regla]) => `${regla.etiqueta}: ${datos[campo]}`);
  const texto = `Nueva solicitud de presupuesto desde la web\n\n${filas.join('\n')}\n`;

  let respuesta;
  try {
    respuesta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.FORM_FROM,
        to: [env.FORM_TO],
        reply_to: datos.email || undefined,
        subject: `Presupuesto web: ${datos.nombre}${datos.empresa ? ` (${datos.empresa})` : ''}`,
        text: texto,
      }),
    });
  } catch (error) {
    console.error('No se ha podido conectar con Resend', error);
    return responder(false, 'No se ha podido enviar. Inténtalo de nuevo o llámanos por teléfono.', 502);
  }

  if (!respuesta.ok) {
    // Queda en los registros de Cloudflare (Workers & Pages → proyecto → Logs).
    console.error('Error de Resend', respuesta.status, await respuesta.text());
    return responder(false, 'No se ha podido enviar. Inténtalo de nuevo o llámanos por teléfono.', 502);
  }

  console.log('Solicitud enviada', { nombre: datos.nombre, empresa: datos.empresa });
  return responder(true, 'ok');
}
