# Medición: capa de datos (dataLayer) para Google Tag Manager

La web envía eventos a `window.dataLayer`. Tag Manager (contenedor **GTM-PWJRZBNT**) los recoge y decide qué etiquetas se activan. El código está en `src/scripts/medicion.ts`.

## Orden de carga (`src/components/Consentimiento.astro`)

Un único script, el primero del `<head>`, hace en este orden:

1. **Modo de consentimiento de Google con todas las señales denegadas:** `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`, `functionality_storage`, `personalization_storage` y `security_storage`, con `wait_for_update: 500`.
2. Inyecta **CookieScript**, el aviso de cookies, que actualiza el consentimiento cuando el visitante elige.
3. Inyecta **Google Tag Manager**.

Los dos scripts se añaden con `async = false`. Así el navegador los ejecuta en ese orden aunque el aviso tarde en descargarse, y no bloquean la carga de la página. Las direcciones de CookieScript y del contenedor de Tag Manager están al principio del componente.

Los enlaces «Configurar cookies» (pie y política de cookies) vuelven a abrir el aviso de CookieScript.

## Atributos en el HTML

| Atributo | Qué indica | Ejemplos |
| --- | --- | --- |
| `data-track` | Tipo de elemento | `cta_telefono`, `cta_email`, `cta_direccion`, `cta_presupuesto`, `cta_link`, `card_servicios`, `card_sector`, `card_trabajo`, `tab_flota`, `filtro_trabajos`, `faq`, `link_inbound`, `link_outbound` |
| `data-label` | Cuál, en concreto | `+34926252208`, `Grúas de celosía`, `Aviso legal` |
| `data-section` | Bloque de la página. Lo lleva el bloque (`<section>`, cabecera, pie…) y los elementos de dentro lo heredan. | `hero`, `flota`, `cta`, `cabecera`, `menu-movil`, `pie`, `barra-movil`, `ventana-presupuesto` |
| `data-menu-1`, `data-menu-2` | Niveles del menú (solo en la cabecera y el menú del móvil) | `Servicios` / `Grúas torre` |
| `data-form-name` | Formulario | `ventana`, `portada`, `contacto` |

Cada botón o enlace nuevo debe llevar `data-track` y `data-label`. Si no los lleva, su clic no se mide.

## Eventos

| Evento | Cuándo | Elementos |
| --- | --- | --- |
| `click_phone` | Clic en un teléfono | `data-track="cta_telefono"` |
| `click_mail` | Clic en un correo | `data-track="cta_email"` |
| `click_address` | Clic en «Cómo llegar» o el mapa | `data-track="cta_direccion"` |
| `click_menu` | Clic en un enlace del menú principal o del menú del móvil | `link_*` en `cabecera` o `menu-movil` |
| `click_footer` | Clic en un enlace del pie | `link_*` en `pie` (teléfono, correo y dirección usan sus propios eventos) |
| `click_faqs` | Se abre una pregunta frecuente (al cerrarla no cuenta) | `data-track="faq"` |
| `click_cta` | Cualquier otro elemento medido: botones de presupuesto, «Ver…», tarjetas, pestañas, filtros, enlaces dentro del contenido | El resto |
| `form_view` | Se ve un formulario: la ventana al abrirse; el de la portada y el de contacto cuando están al 50 % en pantalla (una vez por página) | Formularios |
| `form_error` | Se intenta enviar con campos que faltan o están mal | Formularios |
| `form_submit` | Se envía un formulario válido (justo antes de ir a Netlify) | Formularios |
| `generate_lead` | Netlify ha recibido el formulario y el visitante llega a `/gracias` | Formularios |

## Parámetros

Todos los eventos llevan **todos** los parámetros. Los que no aplican van vacíos (`undefined`), para que Tag Manager no arrastre el valor de un evento anterior.

### Comunes a todos

| Parámetro | Valor |
| --- | --- |
| `section` | `data-section` del elemento o de su bloque |
| `page_url` | URL completa |
| `page_path` | Ruta (`/contacto`) |

### Solo en los clics (`click_*`)

| Parámetro | Valor |
| --- | --- |
| `element` | `data-track` |
| `label` | `data-label` |
| `menu_level_1` | Solo en `click_menu`: primer nivel (`Servicios`, `Clientes`…) |
| `menu_level_2` | Solo en `click_menu`: segundo nivel (`Grúas torre`), vacío si no hay |

### Solo en los formularios (`form_*` y `generate_lead`)

| Parámetro | Valor | Eventos |
| --- | --- | --- |
| `form_name` | `ventana`, `portada` o `contacto` | Todos los de formulario |
| `form_service` | Servicio desde el que se pidió el presupuesto (vacío si es general) | Todos los de formulario |
| `error_field` | Campos con error, separados por comas (`nombre,email,privacidad`) | `form_error` |
| `hashed_mail` | Correo cifrado | `form_submit`, `generate_lead` |
| `hashed_phone` | Teléfono cifrado | `form_submit`, `generate_lead` |

## Datos cifrados (SHA-256)

Solo se envían el **correo** y el **teléfono**. Nunca se envían sin cifrar. Se normalizan y se cifran en el navegador con SHA-256, en hexadecimal y en minúsculas, como pide Google para las conversiones mejoradas:

- **Correo:** sin espacios y en minúsculas. En `gmail.com` y `googlemail.com` se quitan además los puntos antes de la @. Ejemplo: ` Ana.Perez@Gmail.com ` → `anaperez@gmail.com`.
- **Teléfono:** formato internacional E.164: solo cifras y el prefijo `+`. Si tiene 9 cifras, se añade `+34`; si empieza por `00`, se cambia por `+`. Ejemplo: `600 11 22 33` → `+34600112233`.
- Si un campo está vacío, no se envía.

Para que `generate_lead` en `/gracias` tenga los datos, al enviar el formulario se guardan **solo los valores cifrados** en `sessionStorage`. Se borran en cuanto se usan.

## Configuración en Tag Manager

1. **Variables de capa de datos** (versión 2): `section`, `page_url`, `page_path`, `element`, `label`, `menu_level_1`, `menu_level_2`, `form_name`, `form_service`, `error_field`, `hashed_mail`, `hashed_phone`.
2. **Activador de evento personalizado** con expresión regular:
   `^(click_phone|click_mail|click_address|click_menu|click_footer|click_faqs|click_cta|form_view|form_error|form_submit|generate_lead)$`
3. **Etiqueta de evento de GA4** con el nombre `{{Event}}` y los parámetros de arriba.
4. **Conversiones mejoradas:** en la etiqueta de `generate_lead`, configurar los datos proporcionados por el usuario con `sha256_email_address` = `{{hashed_mail}}` y `sha256_phone_number` = `{{hashed_phone}}`. Marcar `generate_lead` como evento clave en GA4.
5. Revisar en la **Configuración de consentimiento** de cada etiqueta que respeta `analytics_storage`, o `ad_storage` y `ad_user_data` en las de publicidad.
