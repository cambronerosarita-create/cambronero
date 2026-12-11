# Puesta en marcha: Cloudflare + Resend

Cómo queda todo:

| Qué | Dónde |
| --- | --- |
| Dominio gruascambronero.com (alquiler anual) | Dinahosting, gestionado por la agencia (no cambia) |
| Correo (trafico@…) | Dinahosting, gestionado por la agencia (no cambia) |
| DNS (la «agenda» del dominio) | Pasa de dinahosting a Cloudflare |
| Web | Un Worker de Cloudflare (`web-gruascambronero`), publicado desde GitHub |
| Formulario de presupuesto | El mismo Worker (`worker/presupuesto.js`) envía el correo con Resend |

Las fases 0 a 3 no tocan la web actual ni el correo: se pueden hacer ya. La fase 4 es el cambio de verdad.

## Fase 0 · Apuntar el DNS actual (5 minutos, antes de nada)

Pide a la agencia que gestiona dinahosting una captura o exportación de **todos** los registros de la zona DNS del dominio. Sobre todo de los de correo:

- **MX**: dicen a qué servidor se entrega el correo.
- **TXT**: SPF (`v=spf1 …`), DKIM (`…_domainkey`) y DMARC (`_dmarc`), que evitan que vuestros correos acaben en spam.
- **CNAME o A** con nombres como `mail`, `webmail`, `smtp`, `imap`, `pop`, `autodiscover`, `autoconfig`.

Esas capturas son la lista que hay que comprobar en la fase 4 para no perder el correo.

## Fase 1 · El Worker de Cloudflare (la web) — hecha

El Worker `web-gruascambronero` está conectado al repositorio `cambronero`, rama `main`:

- Comando de compilación: `npm run build` (Astro genera la carpeta `dist/`).
- Comando de implementación: `npx wrangler deploy` (lee `wrangler.jsonc` y publica `dist/` y el código de `worker/`).

Cada cambio que llega a `main` se publica solo. El estado de cada publicación está en el Worker → **Implementaciones**, y la dirección provisional (`….workers.dev`) en **Información general**.

## Fase 2 · Resend (el envío del formulario)

1. Crea una cuenta gratuita en https://resend.com (3.000 correos al mes y 100 al día).
2. **Domains → Add domain** → `gruascambronero.com`. Resend te dará 2 o 3 registros (un MX y un TXT en el subdominio `send`, y un TXT `resend._domainkey`). **No sustituyen a los del correo de dinahosting**: van en nombres distintos y conviven con ellos.
   - Lo más sencillo es hacer esto después de la fase 4: Resend puede añadirlos solo en Cloudflare con un botón, sin pedir nada a la agencia.
   - Si se hace antes, hay que pedir a la agencia que los añada en la zona DNS de dinahosting (pasarán a Cloudflare con los demás).
3. Cuando el dominio salga como **Verified**, ve a **API Keys → Create API key** (permiso: *Sending access*). Copia la clave: solo se ve una vez.

## Fase 3 · Variables del formulario en Cloudflare

En Cloudflare → **Cómputo → Workers y Pages → web-gruascambronero → Configuración → Variables y secretos**, añade:

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `RESEND_API_KEY` | **Secret** | la clave de Resend |
| `FORM_TO` | Text | `trafico@gruascambronero.com` (o el buzón que deba recibir las solicitudes) |
| `FORM_FROM` | Text | `Web Cambronero <web@gruascambronero.com>` |

Prueba el formulario en la dirección `….workers.dev`. Si no llega el correo:

- Cloudflare → el Worker → **Observabilidad**: ahí aparece si el Worker recibió el envío y qué contestó Resend.
- Resend → **Emails**: historial de cada correo enviado y si se entregó.

## Fase 4 · El cambio de dominio

1. En Cloudflare: **Añadir un dominio** → `gruascambronero.com` → plan **Free**. Cloudflare copia solo la zona DNS de dinahosting.
2. **Revisa la copia contra las capturas de la fase 0, registro por registro.** Todos los MX, TXT y los nombres de correo (`mail`, `webmail`, `autodiscover`…) tienen que estar y con el mismo valor. Los registros de correo deben quedar en **DNS only** (nube gris), nunca con proxy (nube naranja).
3. Cloudflare te dará dos **servidores de nombres** (algo como `ana.ns.cloudflare.com`). Pásaselos a la agencia para que, en dinahosting → el dominio → **Servidores DNS**, sustituya los de dinahosting por esos dos.
4. Espera a que Cloudflare diga que el dominio está **Activo** (de minutos a unas horas).
5. En **Workers y Pages → web-gruascambronero → Dominios**, añade `gruascambronero.com` y también `www.gruascambronero.com` como dominios personalizados.
6. Redirección de www a la versión sin www: en el dominio → **Rules → Redirect Rules → plantilla «Redirect from WWW to root»** (301).
7. Comprueba:
   - https://gruascambronero.com muestra la web nueva, y https://www.gruascambronero.com lleva a ella.
   - Mandas un correo **a** trafico@ desde otra cuenta y llega.
   - Mandas un correo **desde** trafico@ a otra cuenta y llega (sin ir a spam).
   - El formulario de presupuesto llega a `FORM_TO`.
8. En Google Search Console, vuelve a enviar el sitemap: `https://gruascambronero.com/sitemap-index.xml`.
9. En `wrangler.jsonc`, pon `"workers_dev": false` para apagar la dirección provisional `….workers.dev` y que los buscadores no encuentren dos copias de la web.

Si algo del correo falla tras el cambio, casi siempre es un registro que no se copió: compáralo con las capturas y añádelo en Cloudflare.

## Probar la web con Cloudflare en tu ordenador

```bash
npm run preview:cloudflare
```

Arranca la web y el formulario como en Cloudflare, en http://localhost:8787. Para que el formulario envíe de verdad, crea un archivo `.dev.vars` (no se sube a GitHub) con las tres variables de la fase 3.
