# Puesta en marcha: Cloudflare + Resend

Cómo queda todo:

| Qué | Dónde |
| --- | --- |
| Dominio gruascambronero.com (alquiler anual) | Dinahosting (no cambia) |
| Correo (trafico@…) | Dinahosting (no cambia) |
| DNS (la «agenda» del dominio) | Pasa de dinahosting a Cloudflare |
| Web | Cloudflare Pages, publicada desde GitHub |
| Formulario de presupuesto | Función de Cloudflare (`functions/api/presupuesto.js`) que envía el correo con Resend |

Las fases 1 a 3 no tocan la web actual ni el correo: se pueden hacer ya. La fase 4 es el cambio de verdad.

## Fase 0 · Apuntar el DNS actual (5 minutos, antes de nada)

En el panel de dinahosting, entra en el dominio → **Zona DNS** y haz capturas de pantalla de **todos** los registros. Sobre todo de los de correo:

- **MX**: dicen a qué servidor se entrega el correo.
- **TXT**: SPF (`v=spf1 …`), DKIM (`…_domainkey`) y DMARC (`_dmarc`), que evitan que vuestros correos acaben en spam.
- **CNAME o A** con nombres como `mail`, `webmail`, `smtp`, `imap`, `pop`, `autodiscover`, `autoconfig`.

Esas capturas son la lista que hay que comprobar en la fase 4 para no perder el correo.

## Fase 1 · Cloudflare Pages (la web)

1. Crea una cuenta gratuita en https://dash.cloudflare.com.
2. Ve a **Workers & Pages → Crear → Pages → Conectar con Git**, autoriza GitHub y elige el repositorio `cambronero`.
3. Configuración de compilación:
   - Framework: **Astro**
   - Comando de compilación: `npm run build`
   - Carpeta de salida: `dist`
   - Rama de producción: `main` (la web definitiva sale de ahí; el resto de ramas se publican como vistas previas).
4. Guarda. En un par de minutos la web estará en una dirección provisional del tipo `gruas-cambronero.pages.dev`.

A partir de aquí, cada cambio que se sube a GitHub se publica solo.

## Fase 2 · Resend (el envío del formulario)

1. Crea una cuenta gratuita en https://resend.com (3.000 correos al mes y 100 al día).
2. **Domains → Add domain** → `gruascambronero.com`. Resend te dará 2 o 3 registros (un MX y un TXT en el subdominio `send`, y un TXT `resend._domainkey`). **No sustituyen a los del correo de dinahosting**: van en nombres distintos y conviven con ellos.
   - Si haces esto antes de la fase 4, añádelos en la zona DNS de dinahosting y pasarán a Cloudflare con los demás.
   - Si lo haces después, Resend puede añadirlos solo en Cloudflare con un botón.
3. Cuando el dominio salga como **Verified**, ve a **API Keys → Create API key** (permiso: *Sending access*). Copia la clave: solo se ve una vez.

## Fase 3 · Variables del formulario en Cloudflare

En Cloudflare → **Workers & Pages → el proyecto → Settings → Variables and Secrets**, añade (para Production y Preview):

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `RESEND_API_KEY` | **Secret** | la clave de Resend |
| `FORM_TO` | Text | `trafico@gruascambronero.com` (o el buzón que deba recibir las solicitudes) |
| `FORM_FROM` | Text | `Web Cambronero <web@gruascambronero.com>` |

Vuelve a publicar (Deployments → Retry deployment) y prueba el formulario en la dirección `…pages.dev`. Si no llega el correo:

- Cloudflare → el proyecto → **Logs** (o *Real-time logs*): ahí aparece si la función recibió el envío y qué contestó Resend.
- Resend → **Emails**: historial de cada correo enviado y si se entregó.

## Fase 4 · El cambio de dominio

1. En Cloudflare: **Añadir un dominio** → `gruascambronero.com` → plan **Free**. Cloudflare copia solo la zona DNS de dinahosting.
2. **Revisa la copia contra las capturas de la fase 0, registro por registro.** Todos los MX, TXT y los nombres de correo (`mail`, `webmail`, `autodiscover`…) tienen que estar y con el mismo valor. Los registros de correo deben quedar en **DNS only** (nube gris), nunca con proxy (nube naranja).
3. Cloudflare te dará dos **servidores de nombres** (algo como `ana.ns.cloudflare.com`). En dinahosting → el dominio → **Servidores DNS**, sustituye los de dinahosting por esos dos.
4. Espera a que Cloudflare diga que el dominio está **Activo** (de minutos a unas horas).
5. En **Workers & Pages → el proyecto → Custom domains**, añade `gruascambronero.com` y también `www.gruascambronero.com`.
6. Redirección de www a la versión sin www: en el dominio → **Rules → Redirect Rules → plantilla «Redirect from WWW to root»** (301).
7. Comprueba:
   - https://gruascambronero.com muestra la web nueva, y https://www.gruascambronero.com lleva a ella.
   - Mandas un correo **a** trafico@ desde otra cuenta y llega.
   - Mandas un correo **desde** trafico@ a otra cuenta y llega (sin ir a spam).
   - El formulario de presupuesto llega a `FORM_TO`.
8. En Google Search Console, vuelve a enviar el sitemap: `https://gruascambronero.com/sitemap-index.xml`.

Si algo del correo falla tras el cambio, casi siempre es un registro que no se copió: compáralo con las capturas y añádelo en Cloudflare.

## Probar la web con Cloudflare en tu ordenador

```bash
npm run preview:cloudflare
```

Arranca la web y la función del formulario como en Cloudflare, en http://localhost:8788. Para que el formulario envíe de verdad, crea un archivo `.dev.vars` (no se sube a GitHub) con las tres variables de la fase 3.
