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

| Carpeta / archivo | Qué contiene |
| --- | --- |
| `src/pages/` | Una página por archivo. El nombre del archivo es la URL: `contacto.astro` → `/contacto`. |
| `src/layouts/Base.astro` | La plantilla común: `<head>`, fuentes, metadatos para buscadores. Aquí irán la cabecera y el pie. |
| `src/components/` | Piezas reutilizables (botones, tarjetas, secciones…). |
| `src/data/empresa.ts` | Teléfonos, correo y dirección. Si cambian, se cambian solo aquí. |
| `src/data/navegacion.ts` | Menú y listado de maquinaria. |
| `src/styles/tokens.css` | Colores, tipografías y medidas del sistema de diseño. |
| `public/` | Archivos que se sirven tal cual: imágenes, logos, favicon. |

## Publicación

La web se publica en Cloudflare como un Worker (`web-gruascambronero`) cada vez que hay cambios en la rama `main`, y el formulario de presupuesto envía los correos con Resend. Los pasos para ponerlo en marcha y cambiar el dominio sin perder el correo están en [`docs/puesta-en-marcha.md`](docs/puesta-en-marcha.md).

| Archivo | Para qué |
| --- | --- |
| `wrangler.jsonc` | Configuración del Worker de Cloudflare. |
| `worker/index.js` | Código del Worker: atiende `/api/*`; el resto de la web son archivos estáticos. |
| `worker/presupuesto.js` | Recibe el formulario de presupuesto y lo envía por correo. |
| `public/_redirects` | Redirecciones permanentes (por ejemplo, `/inicio` → `/`). |

## Textos de la web actual

En `docs/textos-web-actual/` están copiados los textos de cada página de la web actual, para reutilizarlos al maquetar.

## URLs

Se mantienen las mismas URLs y el mismo dominio que la web actual (`https://gruascambronero.com`, sin www) para no perder posicionamiento:

| URL | Archivo |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/servicios` | `src/pages/servicios.astro` |
| `/maquinaria` | `src/pages/maquinaria/index.astro` |
| `/maquinaria/gruas-autopropulsadas`, `/maquinaria/gruas-de-celosia`, `/maquinaria/camiones-pluma`, `/maquinaria/trailers-y-gondolas`, `/maquinaria/plataformas-elevadoras` | `src/pages/maquinaria/[slug].astro` (una plantilla para las cinco) |
| `/proyectos` | `src/pages/proyectos.astro` |
| `/trabajos-realizados` | `src/pages/trabajos-realizados/index.astro` |
| `/clientes` | `src/pages/clientes.astro` |
| `/contacto` | `src/pages/contacto.astro` |
| `/gruas-torre` | `src/pages/gruas-torre.astro` |
| `/aviso-legal` | `src/pages/aviso-legal.astro` (nueva) |
| `/politica-de-privacidad` | `src/pages/politica-de-privacidad.astro` (nueva) |
| `/cookies` | `src/pages/cookies.astro` |
| `/gracias` | `src/pages/gracias.astro` (tras enviar el formulario; fuera del sitemap) |
| URL que no existe | `src/pages/404.astro` |
| `/inicio` | Redirige a `/` (era un duplicado de la portada). |

La página `/pruebas` de la web actual no se pasa a la nueva.

Si alguna vez cambias una URL, añade una redirección de la antigua a la nueva en `astro.config.mjs`.
