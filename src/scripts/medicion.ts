// Medición: envía a la capa de datos (dataLayer) de Google Tag Manager los clics y los
// pasos de los formularios. La documentación de eventos y parámetros está en docs/medicion.md.
//
// En el HTML cada elemento medible lleva:
//   data-track   → qué tipo de elemento es (cta_telefono, card_servicios, link_inbound…)
//   data-label   → cuál, en concreto (el número, el servicio, el texto…)
//   data-section → en qué bloque está (normalmente lo lleva el bloque y el elemento lo hereda)

type Datos = Record<string, string | undefined>;
declare global { interface Window { dataLayer: unknown[] } }

window.dataLayer = window.dataLayer || [];

// Todos los parámetros que puede llevar un evento. Se envían siempre (vacíos con undefined)
// para que Tag Manager no arrastre el valor de un evento anterior.
const PARAMETROS = ['section', 'element', 'label', 'menu_level_1', 'menu_level_2', 'form_name', 'form_service', 'error_field', 'hashed_phone', 'hashed_mail'];

function enviar(evento: string, datos: Datos) {
  const base: Datos = Object.fromEntries(PARAMETROS.map((p) => [p, undefined]));
  window.dataLayer.push({ ...base, event: evento, page_url: location.href, page_path: location.pathname, ...datos });
}

const seccion = (el: Element) => el.closest<HTMLElement>('[data-section]')?.dataset.section;

// ——— Clics ———
const EVENTO_POR_TIPO: Record<string, string> = {
  cta_telefono: 'click_phone',
  cta_email: 'click_mail',
  cta_direccion: 'click_address',
  faq: 'click_faqs',
};

document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el) return;
  const tipo = el.dataset.track!;
  const sec = seccion(el);
  // Una pregunta frecuente solo cuenta al abrirla, no al cerrarla.
  if (tipo === 'faq' && el.closest('details')?.open) return;

  let evento = EVENTO_POR_TIPO[tipo];
  if (!evento && tipo.startsWith('link_') && (sec === 'cabecera' || sec === 'menu-movil')) evento = 'click_menu';
  if (!evento && tipo.startsWith('link_') && sec === 'pie') evento = 'click_footer';
  evento ??= 'click_cta';

  enviar(evento, {
    section: sec,
    element: tipo,
    label: el.dataset.label,
    menu_level_1: evento === 'click_menu' ? el.getAttribute('data-menu-1') ?? el.dataset.label : undefined,
    menu_level_2: evento === 'click_menu' ? el.getAttribute('data-menu-2') ?? undefined : undefined,
  });
}, { capture: true });

// ——— Formularios ———
const nombreForm = (f: HTMLFormElement) => f.dataset.formName ?? 'formulario';
const servicioForm = (f: HTMLFormElement) => (f.elements.namedItem('servicio') as HTMLInputElement | null)?.value || undefined;
const datosForm = (f: HTMLFormElement): Datos => ({ section: seccion(f), form_name: nombreForm(f), form_service: servicioForm(f) });

// form_view: la ventana, al abrirse; los formularios de la página, al verse en pantalla.
document.addEventListener('presupuesto:abierto', () => {
  const f = document.querySelector<HTMLFormElement>('#presupuesto form');
  if (f) enviar('form_view', datosForm(f));
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entradas) => {
    for (const en of entradas) {
      if (!en.isIntersecting) continue;
      enviar('form_view', datosForm(en.target as HTMLFormElement));
      io.unobserve(en.target);
    }
  }, { threshold: 0.5 });
  document.querySelectorAll<HTMLFormElement>('form[data-form-name]').forEach((f) => {
    if (!f.closest('#presupuesto')) io.observe(f);
  });
}

// form_error: el navegador avisa de cada campo que falta o está mal; se juntan en un solo evento.
const erroresPendientes = new Map<HTMLFormElement, Set<string>>();
document.addEventListener('invalid', (e) => {
  const campo = e.target as HTMLInputElement;
  const f = campo.form;
  if (!f?.dataset.formName) return;
  if (!erroresPendientes.has(f)) {
    erroresPendientes.set(f, new Set());
    setTimeout(() => {
      const campos = [...(erroresPendientes.get(f) ?? [])];
      erroresPendientes.delete(f);
      enviar('form_error', { ...datosForm(f), error_field: campos.join(',') });
    }, 0);
  }
  erroresPendientes.get(f)!.add(campo.name);
}, { capture: true });

// Normalización y cifrado SHA-256 como pide Google (conversiones mejoradas).
function normalizarEmail(v: string) {
  let e = v.trim().toLowerCase();
  const [usuario, dominio] = e.split('@');
  if (usuario && (dominio === 'gmail.com' || dominio === 'googlemail.com')) e = `${usuario.replace(/\./g, '')}@${dominio}`;
  return e;
}
function normalizarTelefono(v: string) {
  let t = v.trim().replace(/[^\d+]/g, '');
  if (t.startsWith('00')) t = '+' + t.slice(2);
  if (!t.startsWith('+')) t = (t.length === 9 ? '+34' : '+') + t;
  return t.length > 4 ? t : '';
}
async function sha256(v: string) {
  if (!v || !crypto?.subtle) return undefined;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// form_submit: el formulario es válido y se envía. Se cifra antes de que la página cambie.
const CLAVE_LEAD = 'cambronero_lead';
document.addEventListener('submit', async (e) => {
  const f = e.target as HTMLFormElement;
  if (!f.dataset.formName || f.dataset.enviando) return;
  e.preventDefault();
  f.dataset.enviando = '1';
  const valor = (n: string) => (f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '';
  const datos: Datos = {
    ...datosForm(f),
    hashed_mail: await sha256(normalizarEmail(valor('email'))),
    hashed_phone: await sha256(normalizarTelefono(valor('telefono'))),
  };
  enviar('form_submit', datos);
  try { sessionStorage.setItem(CLAVE_LEAD, JSON.stringify(datos)); } catch { /* navegación privada */ }
  HTMLFormElement.prototype.submit.call(f);
}, { capture: true });

// generate_lead: Netlify ha recibido el formulario y ha llevado al visitante a /gracias.
if (location.pathname === '/gracias') {
  try {
    const guardado = sessionStorage.getItem(CLAVE_LEAD);
    if (guardado) {
      sessionStorage.removeItem(CLAVE_LEAD);
      enviar('generate_lead', JSON.parse(guardado));
    }
  } catch { /* navegación privada */ }
}

export {};
