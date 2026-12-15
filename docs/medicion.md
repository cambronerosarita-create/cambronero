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

El archivo [`gtm-contenedor.json`](gtm-contenedor.json) tiene ya montadas las variables, los activadores y las etiquetas de GA4. Se importa así:

### 1. Importar

1. En Tag Manager, abre el contenedor **GTM-PWJRZBNT** → **Administrar** → **Importar contenedor**.
2. Elige `gtm-contenedor.json`.
3. Espacio de trabajo: **Existente** (el predeterminado).
4. Opción de importación: **Combinar** → **Cambiar el nombre de las etiquetas, activadores y variables en conflicto**. Así no se borra nada de lo que ya haya en el contenedor.
5. Revisa el resumen y pulsa **Confirmar**.

Qué se importa:

| Tipo | Nombre | Qué hace |
| --- | --- | --- |
| Variable | `DLV - section`, `DLV - page_url`, `DLV - page_path`, `DLV - element`, `DLV - label`, `DLV - menu_level_1`, `DLV - menu_level_2`, `DLV - form_name`, `DLV - form_service`, `DLV - error_field`, `DLV - hashed_mail`, `DLV - hashed_phone` | Leen cada parámetro de la capa de datos (versión 2) |
| Variable | `CONST - ID de medición GA4` | El ID de GA4: **hay que cambiarlo** (paso 2) |
| Variable | `JS - Datos de usuario cifrados` | Junta el correo y el teléfono cifrados con los nombres que espera Google (`sha256_email_address`, `sha256_phone_number`) |
| Activador | `CE - Clics` | Evento personalizado: `^(click_phone\|click_mail\|click_address\|click_menu\|click_footer\|click_faqs\|click_cta)$` |
| Activador | `CE - Formularios` | Evento personalizado: `^(form_view\|form_error\|form_submit)$` |
| Activador | `CE - generate_lead` | Evento personalizado: `generate_lead` |
| Etiqueta | `Google tag - GA4` | Etiqueta de Google con el ID de GA4, en **Inicialización - Todas las páginas** |
| Etiqueta | `GA4 - Clics` | Evento de GA4 `{{Event}}` con `section`, `page_path`, `element`, `label`, `menu_level_1`, `menu_level_2` |
| Etiqueta | `GA4 - Formularios` | Evento de GA4 `{{Event}}` con `section`, `page_path`, `form_name`, `form_service`, `error_field` |
| Etiqueta | `GA4 - generate_lead` | Evento de GA4 `generate_lead` con `section`, `page_path`, `form_name`, `form_service` |

`page_url` no se envía como parámetro a GA4, porque GA4 ya recoge la URL completa (`page_location`). La variable queda creada por si la quieres usar.

### 2. Poner el ID de GA4

Abre la variable `CONST - ID de medición GA4` y cambia `G-XXXXXXXXXX` por el ID de medición de tu propiedad de GA4. Está en GA4 → Administrar → Flujos de datos → Web.

### 3. Conversiones mejoradas (correo y teléfono cifrados)

**Importante:** los datos cifrados **no** se mandan como parámetros normales de GA4 (`hashed_mail`, `hashed_phone`). Las políticas de Google Analytics prohíben enviar datos personales, aunque vayan cifrados, salvo por la función de datos proporcionados por el usuario. Por eso las etiquetas importadas no los llevan.

1. **Variables → Nueva → Datos proporcionados por el usuario.**
   - Tipo: **Código**.
   - Variable de JavaScript: `{{JS - Datos de usuario cifrados}}`.
   - Nombre: `UPD - Datos de usuario`.
2. En GA4 → Administrar → **Recogida de datos** → activa **Recogida de datos proporcionados por el usuario**.
3. En la etiqueta `GA4 - generate_lead`, en **Configuración avanzada**, marca **Incluir datos proporcionados por el usuario de tu sitio web** y elige `{{UPD - Datos de usuario}}`.
4. Si usas Google Ads, en la etiqueta de conversión de Google Ads con el activador `CE - generate_lead`, activa **Incluir datos proporcionados por el usuario** con la misma variable.
5. En GA4 → Administrar → **Eventos clave**, marca `generate_lead`.

### 4. Consentimiento

Las etiquetas de Google respetan solas el modo de consentimiento: con `analytics_storage` denegado, GA4 no guarda cookies; con `ad_user_data` denegado, no se envían los datos cifrados. No hace falta añadir comprobaciones. En **Administrar → Configuración del contenedor**, activa **Habilitar la vista general del consentimiento** para revisarlo.

### 5. Probar y publicar

1. Pulsa **Vista previa** y pon `https://gruas-cambronero.netlify.app`.
2. Haz clic en teléfonos, menú, preguntas, etc., y envía un formulario de prueba. Comprueba que cada evento activa su etiqueta y lleva sus parámetros.
3. En la web de Netlify no sale el aviso de cookies: el plan gratuito de CookieScript solo funciona en gruascambronero.com. El consentimiento se queda denegado y Tag Assistant mostrará las etiquetas de GA4 como enviadas sin cookies. La prueba completa del aviso se hace tras el cambio de dominio.
4. Pulsa **Enviar** para publicar el contenedor.

### Si la importación falla

Crea a mano lo de la tabla del paso 1:
- **Variables:** «Variable de capa de datos», versión 2.
- **Activadores:** «Evento personalizado», marcando «Usar coincidencia de expresión regular» en los dos primeros.
- **Etiquetas:** «Google Analytics: evento de GA4», con el ID de medición y la tabla de parámetros.
