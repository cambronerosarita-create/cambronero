# Puesta en marcha: Netlify

Cómo queda todo:

| Qué | Dónde |
| --- | --- |
| Dominio gruascambronero.com | Dinahosting, gestionado por Siweb (no cambia) |
| DNS (la «agenda» del dominio) | Dinahosting, gestionado por Siweb (solo cambian 2 líneas) |
| Correo (trafico@…) | Dinahosting, gestionado por Siweb (no cambia) |
| Web | Netlify, publicada desde GitHub (rama `main`) |
| Formulario de presupuesto | Netlify Forms (incluido, sin coste) |

**Fecha límite:** Siweb da de baja la web actual el **28/04/2027**. La web nueva tiene que estar publicada antes, con margen.

## Fase 1 · Netlify (la web)

1. Crea una cuenta gratuita en https://app.netlify.com entrando con GitHub.
2. **Add new project → Import an existing project → GitHub**, autoriza el acceso y elige el repositorio `cambronero`.
3. La configuración se lee sola de `netlify.toml` (comando `npm run build`, carpeta `dist`). Rama: `main`.
4. **Deploy**. En un par de minutos la web estará en una dirección provisional `….netlify.app`, que se puede cambiar en *Project configuration → Change project name* (por ejemplo, `gruas-cambronero`).

Cada cambio que llega a `main` se publica solo. Mientras la web esté solo en `….netlify.app`, las páginas llevan una etiqueta para que los buscadores no la indexen.

## Fase 2 · El formulario

1. Tras la primera publicación, en Netlify → **Forms** aparecerá el formulario **presupuesto** (si pide activar la detección de formularios, actívala y vuelve a publicar).
2. **Forms → Form notifications → Add notification → Email notification**: formulario `presupuesto`, correo `trafico@gruascambronero.com` (o el buzón que deba recibir las solicitudes).
3. Prueba a enviar el formulario desde `….netlify.app/contacto`: el envío aparece en **Forms** y llega el aviso al correo.

Si un cliente dice que escribió y no lo recibisteis, mirad en **Forms**: ahí están todos los envíos, también los marcados como spam.

## Fase 3 · El cambio de dominio (antes del 28/04/2027)

1. En Netlify → **Domain management → Add a domain** → `gruascambronero.com`. Netlify añade también `www.gruascambronero.com`. Deja como **dominio principal** `gruascambronero.com` (sin www): es el que tiene hoy el posicionamiento.
2. Netlify indicará los registros que hay que poner en el DNS externo. Pásaselos a Siweb (ver el mensaje de abajo). Normalmente son:
   - `gruascambronero.com` → registro **A** a la IP del balanceador de Netlify (en su documentación, `75.2.60.5`; usa la que muestre el panel). Si hay un registro **AAAA** para el dominio, hay que borrarlo.
   - `www.gruascambronero.com` → registro **CNAME** a la dirección `….netlify.app` del proyecto.
   - **Nada más.** MX, TXT (SPF, DKIM, DMARC) y el resto de registros del correo no se tocan.
3. Cuando Siweb lo cambie, Netlify verifica el dominio y pone el certificado HTTPS solo (de minutos a unas horas).
4. En Netlify → **Deploys → Trigger deploy**, vuelve a publicar: así las páginas dejan de llevar la etiqueta de «no indexar».
5. Comprueba:
   - https://gruascambronero.com muestra la web nueva, y https://www.gruascambronero.com lleva a ella.
   - El correo sigue llegando a trafico@ y saliendo sin ir a spam.
   - El formulario llega.
6. En Google Search Console, vuelve a enviar el sitemap: `https://gruascambronero.com/sitemap-index.xml`.

### Mensaje para Siweb

> Hola, la nueva web de Grúas Cambronero ya está lista. ¿Podéis hacer estos cambios en el DNS de gruascambronero.com?
> - gruascambronero.com: registro A a [IP que indique Netlify] (y borrar el AAAA si existe).
> - www.gruascambronero.com: registro CNAME a [dirección ….netlify.app].
> Por favor, no toquéis los registros del correo (MX, SPF, DKIM, DMARC…), que deben quedar como están.
