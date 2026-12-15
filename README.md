# Web de Cambronero Grúas

Web hecha con [Astro](https://astro.build). Astro convierte los archivos de `src/` en páginas HTML estáticas: rápidas, fáciles de alojar y buenas para el posicionamiento.

## Cómo verla en tu ordenador

Necesitas [Node.js](https://nodejs.org) 22 o superior. La primera vez, instala las dependencias:

```bash
npm install
```

Para arrancar la web en modo desarrollo (se recarga sola cuando cambias algo):

```bash
npm run dev
```

y abre http://localhost:4321.

Para generar la versión final que se sube al servidor (queda en la carpeta `dist/`):

```bash
npm run build
```

## Dónde está cada cosa

Las páginas están maquetadas a partir del diseño de claude.ai («Web Cambronero»): cada página del diseño es una página de Astro con el mismo HTML y los mismos estilos.

| Carpeta / archivo | Qué contiene |
| --- | --- |
| `src/pages/` | Una página por archivo. El nombre del archivo es la URL: `contacto.astro` → `/contacto`. |
| `src/layouts/Base.astro` | La plantilla común: `<head>`, fuentes, metadatos para buscadores, cabecera, pie y ventana de presupuesto. |
| `src/components/Cabecera.astro` | Menú principal y menú del móvil. |
| `src/components/Pie.astro` | Pie de página y barra fija de «Llamar / Presupuesto» en el móvil. |
| `src/components/Presupuesto.astro` | La ventana «Pedir presupuesto» colgada del gancho. |
| `src/data/diseno/` | Las listas del diseño (servicios, flota, clientes, sectores, trabajos…), una por página. |
| `src/styles/paginas/` | Los estilos del diseño, uno por página. |
| `src/scripts/` | Lo que se mueve: menú del móvil, ventana de presupuesto y animaciones de la portada. |
| `public/img/` | Ilustraciones, logos y fotos. |

## Publicación

La web se publica en Netlify cada vez que hay cambios en la rama `main`, y el formulario de presupuesto lo recoge Netlify Forms. Los pasos para ponerlo en marcha y cambiar el dominio sin tocar el correo están en [`docs/puesta-en-marcha.md`](docs/puesta-en-marcha.md).

| Archivo | Para qué |
| --- | --- |
| `netlify.toml` | Cómo compila y publica Netlify la web. |
| Formularios | Todos se llaman «presupuesto» y los recoge Netlify Forms; el campo oculto «servicio» dice desde qué botón se pidió. |
| `public/_redirects` | Redirecciones permanentes (por ejemplo, `/inicio` → `/`). |

## Textos de la web actual

En `docs/textos-web-actual/` están copiados los textos de cada página de la web actual, para reutilizarlos al maquetar.

## URLs

Se mantienen las mismas URLs y el mismo dominio que la web actual (`https://gruascambronero.com`, sin www) para no perder posicionamiento:

| URL | Archivo |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/servicios` | `src/pages/servicios.astro` |
| `/maquinaria` | Redirige a `/servicios` (el diseño no tiene página general de maquinaria). |
| `/maquinaria/gruas-autopropulsadas`, `/maquinaria/gruas-de-celosia`, `/maquinaria/camiones-pluma`, `/maquinaria/trailers-y-gondolas`, `/maquinaria/plataformas-elevadoras` | `src/pages/maquinaria/…astro` (una por máquina) |
| `/proyectos` | `src/pages/proyectos.astro` |
| `/trabajos-realizados` | `src/pages/trabajos-realizados/index.astro` |
| `/trabajos-realizados/trabajo-de-ejemplo` | Plantilla de un trabajo, con textos provisionales. |
| `/sectores` | `src/pages/sectores.astro` (antes `/clientes`, que redirige aquí) |
| `/contacto` | `src/pages/contacto.astro` |
| `/gruas-torre` | `src/pages/gruas-torre.astro` |
| `/aviso-legal` | `src/pages/aviso-legal.astro` (nueva) |
| `/politica-de-privacidad` | `src/pages/politica-de-privacidad.astro` (nueva) |
| `/cookies` | `src/pages/cookies.astro` |
| `/gracias` | `src/pages/gracias.astro` (tras enviar el formulario; fuera del sitemap) |
| URL que no existe | `src/pages/404.astro` |
| `/inicio` | Redirige a `/` (era un duplicado de la portada). |

La página `/pruebas` de la web actual no se pasa a la nueva.

Si alguna vez cambias una URL, añade una redirección de la antigua a la nueva en `public/_redirects` (y en `astro.config.mjs` para verla en local).
