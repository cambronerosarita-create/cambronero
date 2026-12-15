// Animaciones e interacción de la portada (diseño «WebNueva»).
const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const limitar = (x: number) => Math.max(0, Math.min(1, x));
const suave = (t: number) => t * t * (3 - 2 * t);

// 1. La palabra «Cambronero» del fondo del hero se desplaza al bajar.
const fantasma = document.getElementById('hero-ghost');
if (fantasma && !reducir) {
  let pendiente = false;
  const mover = () => {
    pendiente = false;
    const y = limitar(window.scrollY / Math.max(1, window.innerHeight));
    fantasma.style.transform = `translateX(${Math.round((2 - 18 * y) * 10) / 10}%)`;
  };
  window.addEventListener('scroll', () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(mover); }
  }, { passive: true });
  mover();
}

// 2. El cartel baja colgado del gancho y los números cuentan hasta su valor.
const seccionCartel = document.getElementById('cartel');
const cartel = document.getElementById('cartel-colgado');
const datos = document.getElementById('cartel-datos');
const cuentas = Array.from(document.querySelectorAll<HTMLElement>('[data-cuenta]'));
let empezado = false;
const empezar = () => {
  if (empezado || !cartel || !datos) return;
  empezado = true;
  cartel.classList.remove('cartel-espera');
  if (reducir) { datos.style.opacity = '1'; return; }
  cartel.classList.add('cartel-baja');
  let t0: number | null = null;
  const paso = (t: number) => {
    if (t0 === null) t0 = t;
    const n = limitar((t - t0 - 900) / 1200);
    if (n > 0) datos.style.opacity = '1';
    for (const el of cuentas) el.textContent = String(Math.round(Number(el.dataset.cuenta) * suave(n)));
    if (n < 1) requestAnimationFrame(paso);
  };
  for (const el of cuentas) el.textContent = '0';
  requestAnimationFrame(paso);
};
if (seccionCartel && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { empezar(); io.disconnect(); }
  }, { threshold: 0.35 });
  io.observe(seccionCartel);
} else {
  empezar();
}

// 3. Selector de la flota: cada pestaña cambia la máquina de la derecha.
type Maquina = { nombre: string; href: string; ghost: string; dato: string; src: string; alt: string };
const lista = document.getElementById('flota-tabs');
const panel = document.getElementById('flota-panel');
if (lista && panel) {
  const maquinas: Maquina[] = JSON.parse(lista.dataset.maqs ?? '[]');
  const pestanas = Array.from(lista.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const q = (k: string) => panel.querySelector<HTMLElement>(`[data-flota="${k}"]`)!;
  let veces = 0;
  const elegir = (i: number, enfocar = false) => {
    const m = maquinas[i];
    if (!m) return;
    pestanas.forEach((p, j) => {
      p.setAttribute('aria-selected', String(i === j));
      p.tabIndex = i === j ? 0 : -1;
    });
    if (enfocar) pestanas[i].focus();
    panel.setAttribute('aria-labelledby', pestanas[i].id);
    const ghost = q('ghost');
    ghost.textContent = m.ghost;
    ghost.style.fontSize = `min(150px, calc(100cqw / ${(m.ghost.length * 0.68).toFixed(2)}))`;
    const img = q('img') as HTMLImageElement;
    img.src = m.src;
    img.alt = m.alt;
    veces++;
    img.className = veces % 2 ? 'maq-b' : 'maq-a';
    q('dato').textContent = m.dato;
    const enlace = q('enlace') as HTMLAnchorElement;
    enlace.href = m.href;
    enlace.textContent = `Ver ${m.nombre} →`;
    enlace.dataset.label = `Ver ${m.nombre}`;
  };
  pestanas.forEach((p, i) => {
    p.addEventListener('click', () => elegir(i));
    p.addEventListener('keydown', (e) => {
      const n = pestanas.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); elegir((i + 1) % n, true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); elegir((i - 1 + n) % n, true); }
    });
  });
}
