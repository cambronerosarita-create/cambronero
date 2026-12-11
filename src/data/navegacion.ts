// Mapa de la web. Las rutas son las mismas que las de la web actual (gruascambronero.com)
// para no perder posicionamiento: no cambies un slug sin añadir una redirección en astro.config.mjs.
export const maquinaria = [
  { slug: 'gruas-autopropulsadas', nombre: 'Grúas autopropulsadas' },
  { slug: 'gruas-de-celosia', nombre: 'Grúas de celosía' },
  { slug: 'camiones-pluma', nombre: 'Camiones pluma' },
  { slug: 'trailers-y-gondolas', nombre: 'Tráileres y góndolas' },
  { slug: 'plataformas-elevadoras', nombre: 'Plataformas elevadoras' },
] as const;

export const menu = [
  { href: '/servicios', texto: 'Servicios' },
  { href: '/maquinaria', texto: 'Maquinaria' },
  { href: '/proyectos', texto: 'Proyectos' },
  { href: '/trabajos-realizados', texto: 'Trabajos' },
  { href: '/clientes', texto: 'Clientes' },
  { href: '/contacto', texto: 'Contacto' },
];
