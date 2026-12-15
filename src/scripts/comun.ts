// Comportamiento común a todas las páginas: menú del móvil y ventana de presupuesto.

const botonMenu = document.getElementById('boton-menu');
const menu = document.getElementById('menu-movil');

function ponerMenu(abierto: boolean) {
  if (!botonMenu || !menu) return;
  menu.hidden = !abierto;
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  botonMenu.querySelector<SVGElement>('[data-icono="abrir"]')?.toggleAttribute('hidden', abierto);
  botonMenu.querySelector<SVGElement>('[data-icono="cerrar"]')?.toggleAttribute('hidden', !abierto);
}
botonMenu?.addEventListener('click', () => ponerMenu(menu?.hidden ?? false));
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) ponerMenu(false);
});

const ventana = document.getElementById('presupuesto');
let anterior: HTMLElement | null = null;

function abrirPresupuesto(servicio: string) {
  if (!ventana) return;
  ponerMenu(false);
  const caja = ventana.querySelector<HTMLElement>('[data-servicio-caja]');
  const texto = ventana.querySelector<HTMLElement>('[data-servicio-texto]');
  const campo = ventana.querySelector<HTMLInputElement>('input[name="servicio"]');
  if (caja) caja.hidden = !servicio;
  if (texto) texto.textContent = servicio;
  if (campo) campo.value = servicio;
  anterior = document.activeElement as HTMLElement | null;
  ventana.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  ventana.querySelector<HTMLInputElement>('input[name="nombre"]')?.focus({ preventScroll: true });
  document.dispatchEvent(new CustomEvent('presupuesto:abierto'));
}

function cerrarPresupuesto() {
  if (!ventana || ventana.hidden) return;
  ventana.hidden = true;
  document.documentElement.style.overflow = '';
  anterior?.focus();
}

document.addEventListener('click', (e) => {
  const el = e.target as Element;
  const boton = el.closest<HTMLElement>('[data-presupuesto]');
  if (boton) {
    e.preventDefault();
    abrirPresupuesto(boton.dataset.presupuesto ?? '');
    return;
  }
  if (el.closest('[data-cerrar-presupuesto]')) cerrarPresupuesto();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  cerrarPresupuesto();
  ponerMenu(false);
});

// Enlaces «Configurar cookies»: vuelven a abrir el aviso de CookieScript.
// Si CookieScript no ha cargado (por ejemplo, un bloqueador), llevan a la política de cookies.
declare global { interface Window { CookieScript?: { instance?: { show?: () => void } } } }
document.addEventListener('click', (e) => {
  const enlace = (e.target as Element).closest('a[href="#configurar-cookies"]');
  if (!enlace) return;
  e.preventDefault();
  const aviso = window.CookieScript?.instance;
  if (aviso?.show) aviso.show();
  else location.href = '/cookies';
});

export {};
