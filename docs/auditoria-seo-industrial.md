# Auditoría SEO y plan de textos: posicionar a Grúas Cambronero en el sector industrial

*Diciembre de 2026. Punto de partida: según el propietario, lo que da dinero es la construcción y el mantenimiento industrial, por ejemplo las paradas de Repsol, y en general «todo lo que sea industrial»: refinerías y petroquímicas, química, energía, cementeras y cualquier planta industrial. Repsol es solo un ejemplo; la web no debe depender de un cliente concreto. **La web debe posicionar a Cambronero como empresa de grúas para la industria en toda España, no como empresa de Ciudad Real o de Puertollano.** Este documento revisa la web nueva, la competencia y propone qué páginas crear y qué textos poner en cada URL.*

> Lo que está entre **[CORCHETES]** son datos que hay que confirmar con el propietario antes de publicarlos. No hay que inventar nada: en el sector industrial los compradores comprueban todo.

---

## 1. Resumen en 5 líneas

1. **La web nueva habla de grúas en general, no de industria.** «Refinería», «parada» o «mantenimiento industrial» casi no aparecen: el sector que da dinero ocupa una línea en `/clientes`.
2. **Casi nadie busca «grúas para paradas».** Según el autocompletado de Google España (apartado 2 bis), lo que sí se busca es «grúas de gran tonelaje», «grúas para montajes industriales», «montaje y desmontaje de maquinaria industrial», «plan de izado», «grúa de celosía sobre oruga» y las toneladas concretas («grúa 700 toneladas»). Las paradas son el argumento de venta; las visitas entran por esas búsquedas.
3. **Cambronero tiene justo lo que piden las paradas.** En las paradas de refinerías y plantas químicas se usan grúas de unas 30 a 500 t, y de 700 t para los izados más pesados (son las cifras publicadas de varias paradas en España). Cambronero tiene autopropulsadas de hasta 700 t y celosía de 750 t: la flota da para cualquier parada de España, no solo para la de Puertollano.
4. **Propuesta:** crear una página principal de **grúas para la industria** (montajes, paradas y mantenimiento) y **páginas por sector** (refinerías y petroquímica, energía, construcción industrial, cementeras y gran industria, obra civil), todas con alcance **nacional** y llenas de trabajos reales. Además, llenar «Trabajos realizados» con trabajos industriales reales.
5. **Antes de publicar** hay que arreglar varios fallos técnicos: páginas con «Lorem ipsum», sin datos estructurados de empresa y fichas de máquinas con poco texto.

---

## 2. A quién queremos llegar (y qué busca)

El cliente industrial no es un particular que busca «grúa barata». Son pocas personas, pero cada trabajo vale mucho:

| Quién | Qué necesita | Cómo busca / decide |
| --- | --- | --- |
| Jefe de parada / mantenimiento de la planta (refinerías, químicas, eléctricas, cementeras, papeleras, siderurgia…) | Grúas fiables durante semanas, turnos de 24 h, cero incidentes | Lista de proveedores homologados, referencias, certificados |
| **Contratistas de montaje mecánico** que ganan un paquete de una parada en cualquier punto de España | Una empresa de grúas con flota de gran tonelaje y experiencia en plantas | **Google**: «grúas para paradas de planta», «alquiler grúa 700 t», «grúa de celosía 750 t» |
| Ingenierías | Estudio de izados, plan de izado, grúa adecuada | Google + LinkedIn; valoran la ingeniería en 3D |
| Compras | Precio, documentación CAE, seguros, certificados | Piden la documentación; la web les sirve para comprobar que la empresa es seria |

**Conclusión:** la web tiene que hacer dos cosas: (a) **salir** cuando un contratista o una ingeniería de cualquier parte de España busca grúas para una parada o un izado industrial, y (b) **dar confianza** a quien ya nos conoce y entra a comprobar (flota, seguridad, certificados, trabajos parecidos).

---

## 2 bis. Cómo lo busca la gente y cómo lo dice la competencia

### Qué se busca de verdad en Google España

Datos sacados el 15/12/2026 de las **sugerencias de autocompletado de Google España**. Google solo sugiere lo que mucha gente escribe, así que esto dice **qué búsquedas existen**. No dice cuántas hay al mes: para eso hace falta Google Keyword Planner o Search Console.

**Lo más importante: casi nadie busca «grúas para paradas».** Google no sugiere nada para «grúas para paradas», «grúas refinería», «grúas petroquímica», «grúas mantenimiento industrial», «izados industriales» ni «ingeniería de izados». Quien busca «parada de planta» o «parada refinería» suele buscar **trabajo** («trabajo en paradas», «parada refinería Coruña 2026»). El jefe de parada no busca en Google: llama a quien conoce. Por eso:
- la palabra «parada» sirve para **convencer** al que llega a la web, pero no trae visitas por sí sola;
- las visitas llegan por las búsquedas de la tabla siguiente.

| Grupo | Búsquedas que **sí** sugiere Google | Para qué página |
| --- | --- | --- |
| **Gran tonelaje** | grúas de gran tonelaje · alquiler grúa gran tonelaje · empresas de grúas autopropulsadas · empresa de grúas en España · empresa de grúas más grande de España | Portada y página de industria |
| **Por tonelada** | grúa 700 toneladas · grúa de 750 toneladas · grúa 500 / 400 / 200 / 100 toneladas (+ «precio», «ficha técnica», «tabla de carga») · grúa autopropulsada 40 / 60 / 100 tn | Fichas de `/maquinaria/…`: una ficha por grúa grande, con tabla de carga |
| **Celosía y orugas** | grúa de celosía · grúa de celosía sobre oruga · alquiler grúa celosía · alquiler grúa sobre orugas · grúa sobre orugas con pluma de celosía | `/maquinaria/gruas-de-celosia` (título y H1 con «sobre orugas») |
| **Montaje industrial** | grúas para montajes industriales · grúas para industria · montaje y desmontaje de maquinaria industrial · traslado de maquinaria industrial · movimiento de maquinaria industrial · empresa de montaje de maquinaria industrial | **Página de industria** |
| **Izado** | izado de cargas (+ normativa, con grúa, con eslingas) · plan de izado (+ de cargas, normativa, pdf, ejemplo, España) · maniobra de izado · maniobras con grúas telescópicas · maniobras grúas industriales | `/proyectos` + una guía «Plan de izado: qué es y cuándo es obligatorio» |
| **Energía** | grúas para aerogeneradores · grúas para parques eólicos · montaje aerogeneradores · transporte de transformadores (eléctricos, de potencia) · izado de transformador | `/sectores/energia` |
| **Precio** | precio alquiler grúa autopropulsada · precio alquiler grúa telescópica · cuánto cuesta alquilar una grúa | Preguntas frecuentes («¿De qué depende el precio?») |
| **Con ciudad** | grúas de gran tonelaje en Sevilla / Madrid / Tarragona / Huelva / Barcelona / Valencia / Zaragoza / Córdoba · grúas autopropulsadas en Madrid / Sevilla / Zaragoza / Valencia | No hacemos páginas por ciudad (decisión: toda España). En los trabajos realizados sí se dice en qué zona fue cada uno |

**Cuidado con «grúas industriales» y «grúa industrial»:** en Google salen sobre todo puentes grúa de nave y empresas de México. Sirve dentro del texto, pero no como título principal.

### Cómo lo dice la competencia

| Quién | Cómo lo llama |
| --- | --- |
| Eurogruas | «ampliaciones, **re-vamping** y **paradas de mantenimiento**» para petroleras; noticias de cada izado récord («récord de izado en España en el proyecto C-10 de Repsol Cartagena») |
| Grúas Altés | Una página propia por sector: **«Sector petroquímico»** (`/sector-petroquimico/`) |
| Gruinsa (Murcia, hasta 650 t) | «alquiler de grúas de **alto tonelaje** para diferentes **sectores industriales**»; petroquímica y renovables |
| Grúas Aguilar | «solución integral en **elevación y transporte de cargas**», «grúas de **gran tonelaje**», «**ingeniería de elevación**» |
| Mateco | «**paradas técnicas**» |
| Repsol y la prensa | «parada **programada**», «parada técnica», «**gran parada**», «**movimiento de equipos y piezas pesadas**», «maniobras de grúa», «contratistas» |

**Vocabulario recomendado para nuestros textos** (mezclando lo que se busca con lo que entiende el cliente):
- En títulos y H1: **grúas de gran tonelaje**, **montajes industriales**, **mantenimiento industrial**, **izado de cargas / de equipos**, **grúa de celosía sobre orugas**, toneladas concretas (700 t, 750 t).
- En el texto: parada programada, parada técnica, revamping, movimiento de equipos pesados, plan de izado, maniobras críticas, montaje y desmontaje de maquinaria industrial, transporte de transformadores.

---

## 3. Competencia

No ha sido posible abrir las webs de los competidores desde aquí. Como el objetivo es toda España, los rivales que importan son las empresas que ya se venden para la industria a escala nacional (arriba en la tabla); las de la zona van al final. Lo de abajo sale de los buscadores, de directorios y de la web de Grúas Aguilar, que sí se ha podido revisar. Conviene que alguien abra las webs de Montaga y Eurogruas y compruebe estos puntos.

| Empresa | Dónde | Qué se ve | Punto débil para nosotros |
| --- | --- | --- | --- |
| **Eurogruas** | Sevilla y otras delegaciones | Grúas de hasta 1.000–1.350 t; en sus catálogos dice que ha hecho «ampliaciones, revamping y **paradas de mantenimiento** para Repsol, Cepsa, Galp, BP» | **Es el rival directo**: ya se vende como especialista en paradas en toda España. Hay que competir con contenido mejor y trabajos reales |
| **Grúas Aguilar** (gruasaguilar.com) | Madrid, con delegaciones | Web en WordPress con Yoast: una página por servicio, **una página por delegación** («alquiler grúas de gran tonelaje en Madrid»), proyectos con su propia URL, blog, preguntas frecuentes y versiones en catalán e inglés. No tiene delegación en Ciudad Real y no habla de refinerías ni de paradas | Es un buen modelo de estructura, pero no compite por el término «paradas» |
| **Gruinsa** | Murcia | Alquiler de grúas de «alto tonelaje» (hasta 650 t) para sectores industriales; petroquímica y renovables en el sur | Rival nacional de tamaño parecido: comparar su flota y su web en cuanto se pueda abrir |
| **Grúas Altés** | — | Tiene una página propia «Sector petroquímico» con trabajos en refinerías de España y Perú | Es el modelo de página de sector que proponemos |
| Mammoet, Sarens | Multinacionales | Grandes izados en refinerías españolas (por ejemplo, Cepsa) | Compiten en los izados más grandes; en grúas para turnos de parada hay sitio para empresas medianas |
| *Empresas de la zona de Ciudad Real* | | *Compiten por trabajos cercanos, no por el objetivo nacional* | |
| **Montaga** (Montajes Agapito SL) | Polígono Sepes, **Puertollano** | Alquiler de grúas telescópicas, todoterreno y sobre camión; en su objeto social figuran mantenimiento de plantas y grúas de gran tonelaje | En los buscadores aparece sobre todo en directorios, no con páginas propias de paradas |
| **Grúas y Transportes Emilio Aguilar** | Puertollano / Ruidera | Ficha en Páginas Amarillas: grúas hidráulicas, gran tonelaje, camiones grúa, minigrúas | Solo está en directorios |
| **Grúas Autopropulsadas Vigo** | Ctra. de Valdepeñas, **Ciudad Real** | Alquiler de grúas, camiones pluma y plataformas, como Cambronero | En los buscadores solo aparece su ficha de empresa |

**Lo que hacen bien los mejores (y nos falta):**
- Una página por servicio.
- Cada proyecto en su propia URL, con título descriptivo («Sacar tuneladora en Madrid con grúas LTM 1500»).
- Blog con artículos que responden dudas reales.
- Preguntas frecuentes.

**Lo que nadie hace bien (nuestra oportunidad):**
- Una página dedicada a **grúas para paradas de planta**.
- Mostrar **trabajos industriales en distintas plantas de España**, para que se vea que la empresa trabaja en todo el país.
- Contar la **seguridad y la ingeniería de izados** con detalle pensado para el cliente industrial.

---

### 3.1 Qué URLs tiene la competencia (leído de sus sitemaps, 15/12/2026)

| Empresa | Cómo organiza las URLs | Ejemplos reales | Valoración |
| --- | --- | --- | --- |
| **Grúas Aguilar** | Servicio en carpeta, proyectos por tipo, una página por delegación, blog | `/servicios/gruas-moviles/` · `/servicios/gruas-sobre-cadenas/` · `/ingenieria/` · `/proyectos/edificacion/cambio-de-equipos-en-papelera/` · `/delegaciones/alquiler-gruas-de-gran-tonelaje-en-madrid/` · `/entradas-del-blog/…` | **La mejor**, sobre todo por el texto: 1.400–2.250 palabras por página y títulos bien escritos («Alquiler Grúas móviles autopropulsadas»). **No tiene páginas de sector** |
| **Grúas Altés** | Sectores en URLs planas con prefijo `sector-`, y muchas páginas por ciudad | `/sector-industrial/` · `/sector-petroquimico/` · `/sector-energetico-y-renovables/` · `/sector-obra-civil-y-obra-publica/` · `/alquiler-gruas-telescopicas-tarragona/` · `/gruas-cambrils/` | **La única con páginas de sector**, pero flojas: unas 250 palabras, sin H1 y con el título en mayúsculas («SECTOR PETROQUÍMICO \| Gruas Altés»). Se centra en Tarragona y Barcelona |
| **Gruinsa** | Todo plano: cada proyecto es una URL suelta junto a los servicios | `/servicios/` · `/soluciones-de-ingenieria/` · `/certificaciones/` · `/desmontaje-de-alta-complejidad/` · `/montaje-de-puente-grua/` · `/potencia-y-precision-en-la-planta-solar-de-totana/` | Tiene página de certificaciones y proyectos con buen texto (≈800 palabras), pero títulos genéricos («Servicios - Gruinsa») y sin páginas de sector |
| **Eurogruas** | Joomla con `index.php` y números en los proyectos | `/index.php/montaje-eolico` · `/index.php/proyectos/36-planta-hidrogeno-10-mw-montaje-de-electrolizadores` · `/index.php/contacto-localizacion-gruas-y-transportes-especiales-huelva` | **Floja en SEO** pese a ser la más grande: URLs con `index.php`, proyectos de unas 200 palabras sin H1, sin páginas de sector |
| **Montaga** | Servicios planos; las grúas son un servicio más (también hacen andamios, limpieza industrial, aislamiento, taller) | `/alquiler-de-gruas/` · `/limpieza-industrial/` · `/montaje-de-andamios/` · noticias como `/volteo-de-la-caldera-de-biomasa/` | Contratista de mantenimiento industrial más que empresa de grúas; página de grúas de unas 260 palabras |

**Conclusiones:**
1. **Nadie tiene una página principal de grúas para la industria.** `/gruas-para-la-industria` no tiene rival directo.
2. **Solo Altés trabaja por sectores**, y con páginas muy cortas. Unas páginas de sector de 600–900 palabras con H1, preguntas frecuentes y enlaces a la flota ya serían las mejores del grupo.
3. **Lo que más diferencia a Aguilar no son las URLs, sino la cantidad y la calidad del texto.** Nuestras fichas de maquinaria tienen 200–340 palabras, frente a sus 2.000 palabras: ahí está la mayor desventaja.
4. **Las páginas por ciudad son lo habitual** (Aguilar, Altés, Eurogruas), pero no encajan con la decisión de trabajar en toda España sin vincularse a una ciudad, así que no las copiamos.

### 3.2 ¿Son las mejores URLs para nosotros?

Reglas que cumplen todas las propuestas: cortas, en minúsculas, con guiones, sin tildes ni `index.php`, con la palabra que se busca y sin barra final, como el resto de la web.

| Propuesta | Veredicto | Motivo |
| --- | --- | --- |
| `/gruas-para-la-industria` | **Se queda** | «grúas para la industria» aparece en el autocompletado de Google y nadie tiene esa página |
| `/sectores/refino-y-quimica` | **Cambiar a `/sectores/refinerias-y-petroquimica`** | «refino» casi no se usa al buscar; «refinería» y «petroquímica» sí, y son las palabras de la competencia (Altés: `/sector-petroquimico/`) y de la prensa. La química se nombra dentro de la página |
| `/sectores/energia` | **Se queda** | Corta y clara; las búsquedas concretas (grúas eólicas, transformadores) van en el título y el texto |
| `/sectores/construccion-industrial` | **Se queda** | Coincide con lo que dice el propietario y con «montajes industriales» |
| Portada de sectores en `/clientes` | **Recomendable: pasarla a `/sectores`** con redirección permanente desde `/clientes` | Así la carpeta tiene su propia portada y la ruta de migas queda «Inicio / Sectores / Energía». Nadie busca «clientes», y la redirección conserva lo que tenga posicionado. **[DECIDE LA USUARIA: cambia la decisión de mantener todas las URLs actuales]** |
| `/trabajos-realizados/<trabajo>` | **Se queda** | La dirección describe el trabajo: `/trabajos-realizados/cambio-de-transformador-subestacion-grua-400-t`. No hace falta una carpeta por tipo, como Aguilar, hasta que haya muchos |
| `/plan-de-izado` | **Se queda** | Coincide exactamente con la búsqueda «plan de izado» |
| Fichas `/maquinaria/…` | **Se quedan las URLs**; lo que hay que cambiar es el texto | Ver la conclusión 3 |

---

## 4. Auditoría de la web nueva (lo que hay ahora)

### 4.1 Lo que está bien
- Las URLs actuales se mantienen, con redirecciones (`/inicio` → `/`), dirección canónica y sitemap.
- Cada página tiene su propio título y descripción, escritos para buscadores.
- Las fichas de flota usan H3 con la tonelada («Grúa autopropulsada de 700 t»): eso es bueno.
- `/gruas-torre` y `/servicios` tienen texto suficiente; `/gruas-torre` ya tiene preguntas frecuentes con datos estructurados.

### 4.2 Problemas, de más a menos importante

| # | Problema | Dónde | Qué hacer |
| --- | --- | --- | --- |
| 1 | **No hay ninguna página sobre industria ni paradas.** La palabra «parada» no aparece en toda la web | Toda la web | Crear las páginas de la sección 5 |
| 2 | **«Lorem ipsum» en páginas que se publicarán** | `/trabajos-realizados` y `/trabajos-realizados/trabajo-de-ejemplo` | No publicar con ese texto. O se llenan con trabajos reales o se ocultan a los buscadores hasta tenerlos |
| 3 | **`/clientes` tiene muy poco texto** (unas 110 palabras) y es la página que debería hablar de refinerías | `/clientes` | Ampliarla y convertirla en la entrada a las páginas de sector (sección 5.3) |
| 4 | **Fichas de máquinas con poco texto** | `/maquinaria/gruas-de-celosia` (≈210 palabras), `/maquinaria/plataformas-elevadoras` (≈180) | Añadir para qué se usan en industria, tablas de capacidad y preguntas frecuentes |
| 5 | **Faltan datos estructurados de empresa** (`LocalBusiness`/`Organization`: nombre, dirección, teléfono, horario, zona de servicio) | Todas las páginas (solo `/gruas-torre` tiene) | Añadirlos en la plantilla común `Base.astro` |
| 6 | **El H1 de la portada es muy largo**, mezcla la marca con el eslogan y empieza por «Ciudad Real» | `/` | Dejar en el H1 «Alquiler de grúas con operador para la industria y la obra en toda España» y poner el eslogan fuera del H1 |
| 7 | **La portada no menciona industria** en el título ni en la descripción | `/` | Ver la propuesta de la sección 5.6 |
| 8 | Los bloques del pie («Aquí nos tienes», «Cuéntanos tu maniobra») son H2 en todas las páginas | Plantilla | Cambiarlos a texto normal o a `<p>` con estilo, para que los encabezados de cada página sean solo los suyos |
| 9 | En la portada hay 56 imágenes con `alt` vacío | `/` | Revisar: si son decorativas está bien; si son máquinas o clientes, ponerles una descripción |
| 10 | Faltan perfiles externos | Fuera de la web | Ver la sección 7 |

---

## 5. Propuesta de páginas y textos

### 5.1 Mapa de URLs

Las URLs actuales **no se tocan**. Se añaden estas:

| URL nueva | Búsqueda principal | Prioridad |
| --- | --- | --- |
| **`/gruas-para-la-industria`** | grúas de gran tonelaje para la industria · grúas para montajes industriales · montaje y desmontaje de maquinaria industrial · (paradas, mantenimiento industrial) | ★★★ |
| `/plan-de-izado` (guía) | plan de izado · plan de izado de cargas · normativa · ejemplo | ★★ |
| `/sectores/refinerias-y-petroquimica` | (poca búsqueda: página para convencer) · paradas de refinería · revamping | ★★★ |
| `/sectores/energia` | grúas eólicas · montaje de aerogeneradores · transporte de transformadores de potencia | ★★★ |
| `/sectores/construccion-industrial` | montaje de estructuras metálicas · montaje de prefabricados de hormigón · grúas para naves industriales · montaje de silos metálicos | ★★★ |
| `/sectores/cementeras-y-gran-industria` | (poca búsqueda) · cementeras, siderurgia, papeleras | ★★ |
| `/sectores/obra-civil` | grúas para puentes · montaje de vigas en puentes | ★★ |
| `/trabajos-realizados/<trabajo>` (uno por trabajo real) | «parada de [unidad] con grúa de 700 t en una refinería»… | ★★★ |
| `/seguridad-y-certificaciones` (opcional) | Para confianza, no para búsquedas | ★★ |

`/clientes` se mantiene y hace de **portada de sectores**: enlaza a las cinco páginas de `/sectores/…` (ver 5.4).

> Sobre los nombres: «grúas industriales» se confunde en Google con los puentes grúa de nave, y «grúas para paradas» casi no se busca. «Grúas para la industria» y «montajes industriales» sí aparecen en el autocompletado, y la palabra «paradas» va en el título y en el texto para convencer al cliente.

### 5.2 Página estrella: `/gruas-para-la-industria`

**Título (title):** Grúas de gran tonelaje para la industria: montajes, paradas y mantenimiento | Grúas Cambronero
**Descripción (meta description):** Grúas con operador para montajes industriales, paradas de planta y mantenimiento en refinerías, químicas, energía y cementeras. Autopropulsadas hasta 700 t y celosía sobre orugas de 750 t en toda España.

**H1:** Grúas para la industria: montajes, paradas de planta y mantenimiento.

**Entradilla:**
> Una parada se planifica durante meses y se ejecuta en semanas. No hay margen para una grúa que no llega, un operador que no conoce la planta o una maniobra sin estudiar. En Grúas Cambronero llevamos más de 50 años trabajando en refinerías, plantas químicas, centrales y fábricas de toda España, con grúas propias de 7 a 750 toneladas, operadores con experiencia en entorno industrial y cada izado calculado en 3D antes de entrar en la planta.

**H2: Montaje y desmontaje de maquinaria industrial** (2–3 párrafos: traslado y movimiento de maquinaria, montaje de equipos y estructuras, transporte especial)

**H2: Grúas para paradas de planta y mantenimiento**
- Desmontaje y montaje de equipos: intercambiadores, haces tubulares, columnas, reactores, internos de torre.
- Izado de bridas, válvulas, tuberías y estructuras durante el turno.
- Retirada y colocación de equipos de gran tonelaje con grúa de celosía.
- Transporte especial interno y externo con góndolas y tráileres.
- Plataformas elevadoras para trabajos en altura.
- Presencia continua: grúas a pie de unidad **[en turnos de 24 h, CONFIRMAR]**.

**H2: Una flota para cada fase de la parada**
Tabla breve: autopropulsadas de 7 a 700 t · grúas industriales de 25, 40 y 70 t (las que mejor se mueven entre unidades) · celosía de 400 y 750 t · camiones pluma hasta PK 74.000 · plataformas JLG. Enlaces a cada ficha de `/maquinaria/…`.

**H2: Cada izado, estudiado antes de entrar en planta**
Plan de izado en 3D: posición de la grúa, presión sobre el terreno, interferencias con racks y tuberías, eslingado y capacidad. Enlace a `/proyectos`.

**H2: Seguridad y documentación**
> Trabajamos con el objetivo de cero accidentes. Entregamos la documentación de coordinación de actividades empresariales (CAE), los certificados de las grúas y de los operadores **[carné de operador de grúa móvil autopropulsada, formación en riesgo químico / ATEX, CONFIRMAR]** y los seguros **[CONFIRMAR importes]**. **[ISO 9001 / 14001 / 45001: CONFIRMAR si las tienen]**. **[Plantas o empresas en las que son proveedor homologado: CONFIRMAR]**.

**H2: Por qué Grúas Cambronero**
- Flota propia de 7 a 750 t: todas las grúas de la parada con un solo proveedor.
- Operadores acostumbrados a trabajar en planta, con permisos de trabajo y normas de seguridad de cada cliente **[CONFIRMAR]**.
- Desplazamos la flota a cualquier punto de España **[CONFIRMAR plantas o zonas donde ya han trabajado]**.
- Una sola empresa para grúas, transporte especial y plataformas.

**H2: Trabajos en paradas** → 3 tarjetas que enlazan a `/trabajos-realizados/…` (sección 5.5). **Este bloque no se publica hasta que haya trabajos reales**; mientras, la página se sostiene con el resto de apartados.

**H2: Preguntas frecuentes** (con datos estructurados FAQPage, como en `/gruas-torre`):
- ¿Trabajáis en turnos de 24 horas durante la parada?
- ¿Con cuánta antelación hay que reservar las grúas para una parada?
- ¿Hacéis el plan de izado?
- ¿Qué documentación entregáis para la CAE?
- ¿Trabajáis fuera de Castilla-La Mancha?
- ¿Tenéis grúas de reserva si una se avería?

**Llamada a la acción:** «¿Preparas una parada? Cuéntanos el calendario y las maniobras críticas y te proponemos la flota.»

Extensión recomendada: **900–1.300 palabras**.

### 5.3 `/clientes` (URL actual, se amplía)

**Título:** Grúas por sectores: refinerías, energía, construcción industrial y obra civil | Grúas Cambronero
**H1:** Sectores en los que trabajamos.
Una tarjeta por sector, con 2–3 frases y enlace a su página. Orden: **Refinerías y petroquímica**, **Energía**, **Construcción industrial**, **Cementeras y gran industria**, **Obra civil**. «Ingenierías» deja de ser sector: es un tipo de cliente que aparece en todos, y su sitio natural es `/proyectos`.
Entradilla propuesta:
> Más de 50 años moviendo cargas para la industria: paradas y mantenimiento en refinerías y plantas químicas, montaje de parques eólicos y fotovoltaicos, cementeras y grandes obras de ingeniería civil en toda España.

Logos de clientes: **solo con permiso por escrito** de cada empresa (las marcas de las grandes industriales no se pueden usar sin autorización).

### 5.4 Trabajar por sectores (`/sectores/…`)

**Sí conviene, pero con una condición:** según el autocompletado de Google España, casi nadie busca «grúas para [sector]» («grúas para cementera», «grúas para la industria química», «grúas para subestaciones»: sin sugerencias). Lo que sí se busca es **el trabajo concreto** que se hace en cada sector. Por eso cada página de sector se titula por el sector, pero se llena con esos trabajos:

| Página | Búsquedas reales que puede captar | Qué contar |
| --- | --- | --- |
| **`/sectores/refinerias-y-petroquimica`** | Casi ninguna: es la página que **convence** a quien ya nos busca (jefes de parada, compras, contratistas) | Paradas programadas y técnicas, revamping, sustitución de intercambiadores, columnas y reactores, trabajo con la planta en marcha, permisos de trabajo, zonas clasificadas **[ATEX, CONFIRMAR]** |
| **`/sectores/energia`** | grúas eólicas · montaje de aerogeneradores · grúas para parques eólicos · transporte de transformadores de potencia · izado de transformador | Montaje y mantenimiento de aerogeneradores (celosía de 750 t), cambio de transformadores en subestaciones, fotovoltaica, centrales, hidrógeno **[CONFIRMAR en cuáles han trabajado]** |
| **`/sectores/construccion-industrial`** | montaje de estructuras metálicas · montaje de prefabricados de hormigón · montaje de pilares prefabricados · grúas para naves industriales · montaje de silos metálicos | Montaje de naves y plantas nuevas: estructura metálica, prefabricados, cubiertas, silos, depósitos y equipos. Es la «construcción industrial» que dice el propietario |
| **`/sectores/cementeras-y-gran-industria`** | Poca búsqueda | Paradas de horno, virolas, molinos, siderurgia, papeleras, alimentación, depuradoras **[solo los sectores donde haya trabajos reales]** |
| **`/sectores/obra-civil`** | grúas para puentes · grúas para construir puentes · montaje de vigas en puentes | Vigas y tableros de puente, pasarelas, prefabricados de obra pública |

**Cómo se organizan:**
- `/clientes` es la portada de los sectores; `/gruas-para-la-industria` habla del servicio industrial en general y enlaza a refino, energía, construcción industrial y cementeras.
- Cada sector enlaza a **las máquinas que usa** (`/maquinaria/…`) y a **sus trabajos realizados**, y cada trabajo enlaza de vuelta a su sector. Así Google entiende que la web es experta en cada sector.
- Misma estructura en todas (unas 600–900 palabras): qué hacemos en ese sector · qué máquinas usamos · seguridad y documentación propias del sector · 2–3 trabajos reales · preguntas frecuentes · llamada a la acción.

**Reglas para no hacerlo mal:**
1. **Sin trabajos reales todavía (situación a diciembre de 2026), las páginas se apoyan en lo que sí es cierto:** la flota, cómo se planifica cada izado, la seguridad y la documentación, qué tipo de trabajos se hacen en ese sector y preguntas frecuentes bien respondidas. Es suficiente para publicarlas. **No se inventan trabajos, clientes ni cifras.** Cada página deja preparado el bloque de trabajos, que se activa cuando haya 2–3 del sector.
2. **Texto distinto en cada página.** Si se copia el mismo texto cambiando la palabra del sector, Google lo detecta y no posiciona ninguna.
3. **Empezar por tres:** refinerías y petroquímica (dinero), energía y construcción industrial (búsquedas). Las otras dos, cuando haya trabajos o más que contar de esos sectores.

### 5.5 Trabajos realizados: el arma más fuerte

Es lo que convence a un jefe de parada y lo que más posiciona: búsquedas largas y específicas con poca competencia. Pedir al propietario **de 5 a 10 trabajos industriales** con:
- qué se hizo, con qué grúa, en qué tipo de planta y en qué año;
- el reto, la solución y el resultado (las secciones que ya tiene la plantilla);
- **fotos propias**;
- **si se puede nombrar al cliente** o hay que decir «refinería en Castilla-La Mancha».

Modelo de URL y título:
`/trabajos-realizados/parada-unidad-destilacion-grua-700-t` → «Izado con grúa de 700 t en la parada de una unidad de destilación | Grúas Cambronero».

**Ahora mismo no hay trabajos reales que publicar.** Qué hacer:

1. **Al publicar la web, `/trabajos-realizados` no sale** con el texto de ejemplo: se quita del menú, del pie y del sitemap y se marca como no indexable (o se borra la página de ejemplo). Se vuelve a activar cuando haya al menos 3 trabajos.
2. **Buscar en el archivo:** fotos de trabajos de años anteriores en móviles de operadores, correos, redes sociales o la web antigua. Un trabajo de hace años sirve igual si se cuenta bien y se indica el año. **[Preguntar al propietario]**
3. **Empezar a recoger desde ya**, en cada trabajo industrial:
   - 4–6 fotos (la grúa montada, la pieza izada, el conjunto de la planta si se permite), siempre respetando las normas de fotos de cada planta: en muchas refinerías está prohibido sacar fotos sin permiso;
   - una ficha de 5 líneas: fecha, tipo de planta y zona, grúa, peso y radio de la pieza, qué tenía de difícil;
   - si se puede nombrar al cliente o no.
   Con 3–4 de estas fichas se escribe un trabajo realizado en media hora.
4. **Sin nombre del cliente también vale:** «Parada en una refinería del norte de España», «Cambio de transformador en una subestación de 400 kV». El tipo de planta, la grúa y el reto son lo que interesa a quien lee.

### 5.6 Cambios en páginas actuales

| URL | Cambio |
| --- | --- |
| `/` | **Título:** «Alquiler de grúas con operador para industria y obra en toda España \| Grúas Cambronero». **Descripción:** «Grúas con operador de 7 a 750 t para paradas de planta, mantenimiento industrial y obra civil. Camiones pluma, transporte especial y plataformas en toda España.» Añadir un bloque «Paradas y mantenimiento industrial» como **primer servicio** de la lista, con enlace a la página nueva. |
| `/servicios` | Añadir la sección «Paradas y mantenimiento industrial» la primera, y poner «Refino y petroquímica» la primera en la lista de sectores. |
| `/maquinaria/gruas-autopropulsadas` | Párrafo «En la industria»: las grúas industriales de 25–70 t para moverse dentro de la planta y la de 700 t para los izados críticos. Añadir 3–4 preguntas frecuentes. |
| `/maquinaria/gruas-de-celosia` | Ampliar a 500+ palabras: refinerías, eólica, montaje y transporte de la celosía, superficie necesaria, preguntas frecuentes. |
| `/proyectos` | Título: «Ingeniería de izados y planes de izado en 3D para industria y obra \| Grúas Cambronero». Añadir un ejemplo de plan de izado de una parada. |
| `/contacto` | Añadir el campo «¿Es para una parada o un trabajo industrial?» al formulario y, si existe, un contacto directo para paradas. |

---

## 6. Fuera de la web (tan importante como la web)

1. **Perfil de Empresa de Google** (Google Business Profile): categorías «Servicio de alquiler de grúas» y «Servicio de grúas», fotos de la flota en plantas, y pedir reseñas a contratistas y clientes. La ficha de Google lleva la dirección de Ciudad Real porque es donde está la empresa, pero en «zona de servicio» se pone toda España.
2. **Directorios donde ya salen los competidores:** Páginas Amarillas, proveedores.com, QDQ, Empresite. Mismo nombre, dirección y teléfono en todos.
3. **LinkedIn de empresa:** publicar cada trabajo industrial (con permiso). Allí están los jefes de parada y las ingenierías.
4. **Registros de proveedores** de las grandes industriales (petroleras, químicas, eléctricas, cementeras) y de los contratistas que trabajan en sus paradas **[CONFIRMAR en cuáles están ya]**. No es SEO, pero es por donde entra el trabajo.
5. **Prensa del sector:** Interempresas, El Periódico de la Energía, revistas de elevación y prensa de las zonas industriales donde trabajéis. Una nota de prensa o una entrevista que enlace a la web da autoridad.

---

## 7. Datos que hay que pedir al propietario

- [ ] ¿Qué clientes industriales podemos **nombrar** en la web? ¿Tenemos permiso para usar los logos?
- [ ] ¿En qué empresas o plantas son **proveedor homologado**? ¿Desde cuándo?
- [ ] Certificados: ISO 9001, 14001, 45001; formación de operadores (riesgo químico, ATEX, espacios confinados…).
- [ ] ¿Trabajan en turnos de 24 h en las paradas? ¿Cuántas grúas han llegado a tener a la vez en una parada?
- [ ] ¿Hay fotos o datos de trabajos industriales antiguos (móviles de operadores, correos, redes, web antigua)? Desde ya, recoger fotos y una ficha corta en cada trabajo (ver sección 5.5).
- [ ] ¿En qué plantas y zonas de España han trabajado (refinerías, químicas, centrales, cementeras)? ¿Hidrógeno, fotovoltaica o subestaciones?
- [ ] **Por sector**, ¿qué trabajos tienen para enseñar? Refinerías y petroquímica, energía (eólica, subestaciones, fotovoltaica), construcción industrial (naves, estructura metálica, prefabricados, silos), cementeras y gran industria, obra civil (puentes). ¿Qué sector da más dinero después de las paradas?
- [ ] ¿Hay una persona de contacto para paradas (nombre y móvil)?

---

## 8. Orden de trabajo propuesto

| Fase | Qué | Cuándo |
| --- | --- | --- |
| 1 | Pedir los datos de la sección 7 | Ya |
| 2 | Arreglos técnicos: datos estructurados de empresa, H1 de la portada, H2 del pie y «Lorem ipsum» | Antes de publicar la web |
| 3 | `/gruas-para-la-industria` + cambios en `/`, `/servicios` y `/clientes` | Antes de publicar la web (fecha límite: 28/04/2027) |
| 4 | Primeros trabajos realizados (del archivo o de los próximos trabajos). Activar `/trabajos-realizados` cuando haya 3 | En cuanto los haya; hasta entonces, la página queda oculta |
| 5 | Páginas de sector: primero refinerías y petroquímica, energía y construcción industrial; después el resto. Ampliar las fichas de maquinaria | Las tres primeras con la publicación si hay trabajos para llenarlas; el resto, 1–2 meses después |
| 6 | Perfil de Google, directorios y LinkedIn | En paralelo |
| 7 | Revisar en Search Console qué búsquedas traen visitas y ajustar textos | Cada mes |

---

## 9. Límites de esta auditoría

- **Sabemos qué búsquedas existen (autocompletado de Google España), pero no cuántas hay al mes.** Para eso hace falta Google Keyword Planner (gratis con una cuenta de Google Ads) o Search Console. En este sector las búsquedas son pocas pero valen mucho: un solo contrato de parada compensa todo el trabajo. Cuando la web esté publicada, Search Console dirá qué funciona.
- Las webs de Montaga, Eurogruas, Grúas Vigo, Sarens, Grúas Aguado, Gruinsa y Grúas Altés no se han podido abrir desde aquí; lo que se dice de ellas viene de buscadores y directorios.

### Fuentes
- Cifras de paradas publicadas (ejemplos de Puertollano): [La Cerca: parada de destilación, más de 40 M €](https://www.lacerca.com/noticias/ciudad_real/repsol-puertollano-parada-destilacion-inversion-40-millones-euros-789243-1.html) · [El Periódico de la Energía: mayor parada, 660.000 horas](https://elperiodicodelaenergia.com/repsol-acometera-mayor-parada-tecnica-puertollano-660-000-horas-120-millones/) · [Mi Ciudad Real: grúas de 30 a 500 t en la parada de Repsol Química](https://www.miciudadreal.es/2021/05/21/puertollano-75-profesionales-garantizan-la-seguridad-de-la-parada-de-repsol-quimica-durante-las-24-horas-del-dia/) · [Interempresas: la mayor parada del complejo](https://www.interempresas.net/Estaciones-servicio/542012-Repsol-inicia-la-mayor-parada-del-Complejo-Industrial-de-Puertollano.html) · [ENCLM: 25 M € en paradas](https://www.encastillalamancha.es/ciudad-real/repsol-invertira-25-millones-en-las-paradas-de-varias-unidades-de-su-complejo-industrial-en-puertollano/)
- Competencia: [Montaga en proveedores.com](https://www.proveedores.com/proveedores/montaga/) · [Montajes Agapito SL](https://ranking-empresas.eleconomista.es/MONTAJES-AGAPITO.html) · [Grúas Autopropulsadas Vigo](https://empresite.eleconomista.es/GRUAS-AUTOPROPULSADAS-VIGO.html) · [Páginas Amarillas: elevación en Puertollano](https://www.paginasamarillas.es/a/alquiler-de-aparato-de-elevacion/ciudad-real/puertollano/) · [Catálogo de Eurogruas (paradas para Repsol y Cepsa)](https://ieferia.interempresas.net/FeriaVirtual/Catalogos_y_documentos/150416/EHL2014.pdf) · [Flota de Eurogruas (Liebherr)](https://www.liebherr.com/es-cl/n/eurogruas-moderniza-su-flota-de-grúas-móviles-en-españa-con-nueve-grúas-liebherr-nuevas-24391-4985616) · [gruasaguilar.com](https://gruasaguilar.com/)
- Cómo lo dice la competencia: [Grúas Altés: sector petroquímico](https://gruasaltes.es/sector-petroquimico/) · [Eurogruas: récord de izado en Repsol Cartagena](https://www.eurogruas.com/noticias/112-eurogruas-marca-un-nuevo-record-de-izado-en-espana-dentro-del-proyecto-c-10-repsol-cartagena) · [Gruinsa: alto tonelaje para sectores industriales](https://huelvaya.es/2021/06/02/alquiler-de-gruas-de-alto-tonelaje-para-diferentes-sectores-industriales-en-andalucia/) · [Gruinsa (Diario Bahía de Cádiz)](https://diariobahiadecadiz.com/noticias/el-resto-del-mundo/gruinsa-la-empresa-murciana-dedicada-al-alquiler-de-gruas-de-alto-tonelaje)
- Contexto de paradas: [Repsol Tarragona, diario de la gran parada](https://tarragona.repsol.es/content/dam/repsol-complejos-industriales/tarragona/gp2024-gran-parada-opsm-y-derivados/diarios/20240213%20Parada%20News%2029.pdf) · [Mateco: paradas técnicas](https://www.interempresas.net/Elevacion/393705-Mateco-ofrece-una-solucion-completa-para-las-paradas-tecnicas.html)
