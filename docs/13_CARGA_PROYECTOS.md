# 13 — Carga de los proyectos de Diseño

Implementación de `12_ESPECIFICACION_PROYECTOS.md` (documento de Coni, versión con archivos; se conserva sin cambios). Rama `contenido/proyectos-diseno`.

## Qué está hecho

- Los 4 proyectos DEMO de Diseño se reemplazaron por **Castaño**, **Kingsbury · Calendario 2022** e **Hijas del Caldero**, en ese orden, con los textos aprobados del documento, sin reescribir.
- **46 imágenes** cargadas en `public/assets/proyectos/<proyecto>/`, con el nombre del ID de su ficha (1.1a, 2.3, 3.5c…).
  - WebP (calidad 82; 58 en los logos blanco/negro por peso) + respaldo JPG (PNG si tiene transparencia), máximo 2400 px en el lado largo.
  - Todas dentro del peso del documento (≤ 400 KB en grilla, ≤ 800 KB en portada). Total WebP: ~6,9 MB.
  - Cada imagen tiene su texto alternativo (`alt`) descriptivo.
- Estructura de cada caso: título, bajada, Rol / Años / Alcance, descripción, portada y bloques.
  - **Castaño:** portada = arte plano (1.1a) → render 3D y escena (1.1d, 1.1e) → fotos originales chicas (1.1b, 1.1c) → packaging en grilla → punto de venta en franja.
  - **Kingsbury:** portada = montaje del calendario (2.0) → portada plana (2.1) → enero, junio y diciembre en grilla → contraportada (2.5) como cierre.
  - **Hijas del Caldero:** portada = logo dorado → versiones de logo → etiquetas planas + fila de 5 acondicionadores → **montajes de producto justo después (3.5)** → aplicaciones → redes y eventos.
- Fondo uniforme por proyecto (crema, azul claro, negro). Excepciones por pieza: logo negro sobre crema claro y etiquetas sobre blanco, para que se vean.
- **Videos:** no se subieron (irán a Vimeo). Los bloques «Contenido para redes» (Castaño) y «Animación» (Hijas del Caldero) están preparados en el JSON y **no aparecen** hasta tener el enlace de Vimeo. La política de seguridad ya permite `player.vimeo.com`.
- Informática sigue con proyectos DEMO.

## Decisiones tomadas al cargar (revisar con Coni)

- **1.3b exhibidor:** venía con dos vistas juntas; se usa solo la más nítida (la derecha), como pide el documento.
- **3.3a afiche:** se taparon el teléfono y el correo de la escuela (datos de contacto de terceros, regla de la sección 0). Se mantiene @hijasdelcaldero.
- **3.3d tarjeta:** se tapó el teléfono personal de Coni (igual que en el CV público).
- **3.6b flyer «Lectura de Tarot Online»:** no se incluyó porque muestra el nombre de otra persona (regla de datos personales).
- **3.5 montajes y 1.1d / 1.1e:** el documento indica que son montajes generados a partir del arte real. Los textos alternativos dicen «Montaje de producto» / «Render 3D» para no presentarlos como fotos reales.
- La sección 3.7 excluye flyers de horóscopo/tarot, pero la 3.6 dice que Coni los agregó: se respetó la 3.6 (grilla chica al final).

## Cómo cargar más piezas

1. Optimizar (reglas de la sección 0): WebP ~82 + JPG, ≤ 2400 px, sin franjas legales, QR vigentes ni datos de terceros.
2. Guardar en `public/assets/proyectos/<id-del-proyecto>/`.
3. En `data/demo-content.json`, en la pieza: `src` (WebP), `fallback` (JPG/PNG), `alt`, `ratio` y `caption`.
4. Para un video: subirlo a Vimeo y poner el enlace en `vimeo` de la pieza correspondiente (ya existen con `pending`).

## Pendiente

- Coni: subir a Vimeo `hdc promo.mp4` (y opcionalmente `igexport-C4gMMPip5cN.mp4` e `igexport-C4s9PK5ruz0.mp4`) y pasar los enlaces.

## Informática: Grado Cerrado (agregado el 13 de noviembre)

- Primer proyecto real de Informática. Los 3 DEMO de Informática se mantienen por ahora (no se borra nada sin pedirlo).
- 11 imágenes en `public/assets/proyectos/grado-cerrado/` (WebP + PNG/JPG, ~0,6 MB en WebP): portada, 6 pantallas, logotipo, isotipo, arquitectura en Azure y modelo de datos.
- **No llegó documento con textos.** Los textos se escribieron solo con lo que muestran las imágenes (bajada de la portada, funciones visibles en las pantallas, servicios del diagrama y tablas del modelo). Fondo del proyecto: amarillo de la marca `#F5D96C`.
- **Confirmado por Coni:** proyecto de título en equipo (Capstone, Duoc UC), 2025; ella hizo principalmente el frontend y apoyó en backend.
- **Repositorio:** está en la cuenta de la compañera (github.com/AstGon/Grado_Cerrado, carpetas Fase1–Fase3). Falta que Coni confirme si se enlaza.

## Videos de Vimeo (agregados el 16 de noviembre)

Se revisaron los 60 videos públicos de vimeo.com/conoflor y se usaron los que calzan con lo publicado:

- **Castaño · Contenido para redes:** tutorial de pedidos (716184922), compra online y retiro (716185024), Café Castaño (716184408). Reemplazan a los mp4 de Instagram, que no estaban en Vimeo.
- **Kingsbury · Animaciones para redes (bloque nuevo):** Pan Perfecto (716186262), Kingsbury (716186176), Wholegrain (716184993), 50/50 (716186218).
- **Hijas del Caldero · Animación:** logo animado (357417276), Ostara (363591215), Luna cuervo (363591260). `hdc promo.mp4` sigue pendiente (no está en Vimeo).
- **Marcas (ventana con video):** Castaño, Kingsbury, Patagonia Donuts, Universidad Central, ISA InterChile, Municipalidad de La Granja (vía Brecha Digital, según la descripción del video). Se quitó la imagen DEMO de Proust House.

Los videos muestran la portada de Vimeo con botón de reproducir; el reproductor se carga solo al tocarlo (rendimiento). Portadas en `public/assets/proyectos/<proyecto>/video-<id>` y `public/assets/marcas-videos/`.

## Informática completa (16 de noviembre, decisión delegada por Coni: «dale con lo que creas mejor»)

- **R·MEDY** (nuevo): capturas del sitio publicado rmedymd.com (inicio, buscador guiado, grilla de servicios, cuatro pasos, formulario; escritorio y celular) y del prototipo de app encontrado en su Drive (carpeta ROBERT). Texto basado en su CV. Enlace «Ver sitio publicado». **No se usaron** las secciones con fotos/nombres de médicos ni reseñas de pacientes (datos de terceros), ni la boleta o cotización del Drive. *Por confirmar con Coni:* qué secciones del sitio publicado son diseño suyo (la implementación figura de Forward Marketing).
- ~~**Grupo Cero**~~ (quitado el 16 de noviembre a pedido de Coni; repo Confloresc/Prueba-1): galería de arte de artistas locales, capturas tomadas localmente (Bootstrap servido desde npm). Proyecto en equipo con Astrid, 2023 (según fechas del repositorio). Enlace «Ver repositorio».
- **No incluidos:** App de asistencia QR (AstGon/myApp-ApiLogin-) y Estacionamiento (AstGon/Parking): visualmente muy básicos frente al resto (pantallas blancas, imágenes rotas) y la app muestra nombres reales de compañeros. Se pueden mencionar más adelante como enlaces a repositorio.
- **Se quitaron los 3 proyectos DEMO** de Informática: quedan Grado Cerrado, R·MEDY y Grupo Cero.
- Nuevo campo `links` en los proyectos (botones a sitio o repositorio).

## Vancouver Laser & Skin Care Centre (16 de noviembre)

Caso de estudio UX/UI armado con el material del Drive de Coni (carpeta ROBERT › VANCOUVER, mismo grupo de clínicas que R·MEDY, misma dirección en 750 West Broadway):
- Diagnóstico y textos tomados de sus documentos «Revisión inicial y levantamiento de secciones», «Estilo Visual 1» y «Estilo Visual 2».
- Imágenes: mapa del sitio, 4 wireframes (PDF exportado), estilo 1 y 2 (inicio y tratamientos), diseño final (inicio, destacados y Explore Treatments).
- Se recortaron las secciones de reseñas con nombres de pacientes. No se usaron cotizaciones.
- Año 2025 (fechas de los archivos). *Por confirmar con Coni:* si va como proyecto propio o dentro de R·MEDY, y si el rediseño está publicado (vancouverlaser.com) para enlazarlo.

## R·MEDY con el diseño de Figma (16 de noviembre)

- Coni exportó desde Figma (con Claude en Chrome) las 12 pantallas **mobile** de la página «RMEDY — RESTRUCTURE» (804 × 1732, 2x). Reemplazan las capturas del sitio publicado (se borraron).
- Portada: composición con tres pantallas en marcos de celular (terapia hormonal, inicio, reserva).
- Bloques: Inicio y navegación · Programas · Herramientas para decidir (evaluación, precios, reserva, contacto) · Contenido y marca. Textos escritos a partir de lo visible en las pantallas.
- Se mantiene el botón «Ver sitio publicado» (rmedymd.com).
- Se intentó la API de Figma con clave personal; la primera clave guardada fue rechazada (inválida) y Coni prefirió no entregar otra. Esa credencial inválida quedó guardada en el entorno y puede borrarse desde la configuración del entorno.

## Cambio del 16 de noviembre: Estacionamiento en vez de Grupo Cero

- Coni pidió **quitar Grupo Cero** y poner la app de estacionamiento o la de reconocimiento facial.
- **Reconocimiento facial: no está en GitHub.** Se revisaron todos los repositorios públicos de Confloresc y AstGon (Api, Estacionamiento, Estacionamiento2, Parking, ASTRID, PaginaWeb, myApp-ApiLogin-, etc.): ninguno tiene código de cámara o rostros. Puede estar en otra cuenta, en el Drive o en su computador.
- **Arriendo de Estacionamientos** (repo AstGon/Estacionamiento, fork Confloresc/Estacionamiento, nov. 2023): se usó la versión más completa (perfil, vehículos, calificaciones, reportes PDF), no la anterior «Parking» que se había descartado.
  - Capturas tomadas corriendo la app localmente con una **copia de la base de datos con nombres, correos, teléfonos y RUT ficticios** (la base del repositorio trae datos reales de la compañera).
  - El logo no cargaba en Linux porque el código pide `Logo.png` y el archivo es `logo.png` (en Windows funcionaba); solo en la copia de capturas se duplicó el archivo. Font Awesome se sirvió desde npm para que se vean las estrellas.
  - Portada en computador (2880 × 1800) y 9 pantallas de celular en tres secciones: Entrada y tipos de cuenta, Buscar/reservar/calificar, Panel del dueño.
  - **Sin enlace a repositorio** por ahora: el repo público incluye `db.sqlite3` con datos personales reales (teléfono y RUT). Recomendado borrarlo del repo antes de enlazarlo.
  - Año 2023 y Duoc UC según el repositorio (correo institucional de la compañera); falta confirmación de Coni.

## Cambio del 13 de diciembre: Agenda de Vida y DUIBHRÉ en vez de Estacionamiento

- Coni pidió **sacar Estacionamiento** y poner en su lugar **Agenda de Vida** (el «diario» en pixel art), y además agregar **DUIBHRÉ** (el grimorio de cosas mágicas). Ambos son proyectos personales de 2026, en el universo Informática. Los datos de contexto («Proyecto personal», 2026, rol «Diseño y desarrollo») son una propuesta: falta que Coni los confirme.
- **Agenda de Vida** (artefacto privado «Agenda de Vida» en claude.ai): app en un solo archivo HTML. Se ejecutó localmente con una **partida de ejemplo** armada para la portafolio (tareas, pagos, metas y montos genéricos); no hay nombres de clientes, personas, jefes ni datos personales reales. Contiene: portada de escritorio, animación (WebP animado: tarea completada → sube de nivel → camina a otra habitación), cuatro habitaciones, escalera al cielo, tablero y cuatro capturas de celular.
- **DUIBHRÉ** (artefacto privado «DUIBHRÉ — Grimorio de un alma»): se sirvió su copia publicada y se tomaron capturas con su contenido de ejemplo (la lavanda, etc.); no tiene datos de Coni. Portada de escritorio y ocho capturas de celular en tres secciones. Se declara «en construcción».
- Ninguno de los dos tiene enlace público (los artefactos son privados). Cuando se decida dónde alojarlos, se agrega un botón «Ver proyecto» en `links`.
- Se quitó **Estacionamiento** (imágenes y entrada del JSON). Queda en el historial de git por si se retoma, y la nota anterior sobre la base de datos con datos personales sigue vigente.
- Pendiente de Coni: confirmar año y contexto, si Agenda de Vida se muestra con su nombre en la placa del personaje («CONI») y si DUIBHRÉ lleva texto de «en construcción».

## Cambio del 14 de diciembre: más Castaño, textos faltantes y herramientas

- **Castaño** (imágenes nuevas de Coni): se agregaron tres secciones. **Pan Dúo** (renders del pan pita, molde 585 g y XL 760 g), **Packaging Kingsbury** (trasera «El pan perfecto» y prueba impresa) y **De la pantalla a la imprenta** (pruebas de Pan Hallulla, Hot Dog, Cinnamon Roll, platos preparados y film del Pan Dúo).
- **Imágenes dejadas fuera a propósito:** las que muestran nombres o firmas de terceros (ejecutivo de la imprenta, firma manuscrita con nombre y fecha), pantallas fotografiadas con poca nitidez y duplicados. En la foto del Cinnamon Roll se recortó la etiqueta para sacar objetos personales del escritorio.
- **Kingsbury 2022:** se completaron los textos que faltaban (portada, mes a mes, contraportada y animaciones), cortos y directos.
- **Herramientas:** el caso ahora muestra «Herramientas» solo cuando hay datos. Cargadas las que se pueden comprobar: Castaño (Illustrator, Pantone, render 3D), Grado Cerrado (Ionic, Angular, .NET Core, Azure, PostgreSQL, Firebase), R·MEDY (Figma), Agenda de Vida (HTML, CSS, JavaScript, SVG) y DUIBHRÉ (React, Vite, CSS). Faltan Kingsbury, Hijas del Caldero y Vancouver Laser: pendiente de Coni.
- **Head y Calu con IA:** pendiente. En el Drive no apareció material de IA de esas marcas (solo carpetas «IA …» de decoración de espacios y una propuesta de servicios con precios, que no se usa).

## Cambio del 14 de diciembre (2): Proust House con SPM, Arbor e Imagination Station; Kingsbury dentro de Castaño

- **Proust House** es ahora un proyecto de Diseño (agencia) y muestra adentro a sus tres clientes: **Scotch Plains Montessori (SPM)**, **Arbor Counseling Centers** e **Imagination Station**. Son sistemas de Instagram hechos con IA (Claude Design). Se mantiene la regla: Proust House es la agencia y los tres son sus clientes, no marcas propias.
- Origen: zip de Coni con el código de los tres lienzos (`*.dc.html`). **Las fotos subidas no vienen en el zip** (rutas `/_blob/…`), así que cada tablero se renderizó sin fotos y se ocultaron los íconos de imagen rota.
- **Piezas elegidas:** SPM (posts, mapa de tres preguntas, kit), Arbor (tríptico del perfil, posts, historias) e Imagination Station (kit, posts, carrusel Open Play, perfil y grilla).
- **Piezas dejadas fuera a propósito:** tableros con nombres de personal de los clientes (equipo de Arbor, directora y dueñas de SPM, equipo de Imagination), tableros casi vacíos sin sus fotos y el «Sistema visual» de Arbor, que dice estar basado en la web de otra marca (Attune).
- **Nombres ocultos:** en los tableros de Arbor elegidos aparecían nombres de terapeutas; se reemplazaron por «Nombre» al renderizar (el diseño original no se modificó).
- **Kingsbury** deja de ser un proyecto aparte: su calendario 2022 (portada, mes a mes, contraportada) y sus animaciones pasaron a Castaño, junto a «Packaging Kingsbury». Las imágenes siguen en `public/assets/proyectos/kingsbury-calendario-2022/`.
- Pendiente de Coni: confirmar año («2026») y contexto («Agencia · tres clientes»), y si en las fotos reales de cada cliente hay permiso para mostrarlas.

## Cambio del 14 de diciembre (3): código de DUIBHRÉ y Agenda de Vida

- **DUIBHRÉ:** botón «Ver código» hacia `github.com/constanzaflorescatalan/duibhre` (repositorio público de Coni). Se revisó antes de enlazar: sin correos, teléfonos, claves ni datos personales. Stack real (de `package.json`): React, TypeScript, Vite, Dexie (IndexedDB), Zod, Vitest (más date-fns y astronomy-engine). Texto de alcance actualizado.
- **Agenda de Vida:** no tiene repositorio. Es un solo archivo HTML y **su versión original trae datos reales por defecto** (nombres de compañeros de trabajo y de clientes, pagos, citas), así que **no debe subirse tal cual a un GitHub público**. Pendiente de Coni: decidir si se prepara una versión limpia con datos de ejemplo para publicar en un repositorio nuevo.

## Cambio del 14 de diciembre (4): fotos de Imagination Station

- Segundo zip de Coni con las fotos de **SPM (14)** e **Imagination Station (23)**. **Arbor sigue sin fotos** (115, van aparte).
- **Imagination Station** se volvió a renderizar con sus fotos (0 imágenes rotas) y se agregó el carrusel de cumpleaños. Las fotos parecen generadas con IA (estilo uniforme, sin personas reales), pero **falta que Coni lo confirme**; por eso el texto de la página no lo afirma.
- **SPM: fotos NO incluidas en el sitio.** Muestran caras de niños y niñas identificables (parecen de banco de imágenes, sin confirmar). Como el repositorio es público, no se subieron. Los tableros de SPM siguen sin foto. Pendiente de Coni: si tiene permiso del cliente para mostrarlas, o si se usan versiones con las caras ocultas.

## Cambio del 14 de diciembre (5): más piezas de SPM

- Coni pidió mostrar más cosas de SPM. Se sumaron tres carruseles de seis láminas (método, comidas incluidas y visita en persona), dos posts más (comidas y visita) y una propuesta de historias, además del kit con sus fotos.
- **Fotos con niños sin desenfocar:** primero se publicaron con las caras desenfocadas; después Coni escribió «ponlas si tenemos el permiso» (se entendió como que el permiso existe). **Falta confirmarlo con claridad**: el repositorio es público, así que si el cliente no autoriza, hay que volver a la versión desenfocada (el script de render la genera) y rehacer el historial de las imágenes.
- **No se usaron** los tableros «con foto» (`D*-fotos`) ni los que tienen textos pendientes entre corchetes (por ejemplo «[dirección]», «[hora]»).
- **Arbor sigue sin fotos:** el zip pedido al otro Claude no las trae. Hay 48 para los tableros Kit; están pendientes.

## Cambio del 14 de diciembre (6): equilibrio entre los tres clientes

- Coni dijo que había demasiado de SPM comparado con los otros dos. SPM pasó de 9 piezas a 4 (posts, historias, kit y un carrusel), frente a 3 de Arbor y 5 de Imagination Station. Se quitaron del sitio el mapa de tres preguntas, los posts de comidas y visita y los carruseles de comidas y visita (siguen en el historial de git).

## Cambio del 14 de diciembre (7): código de Agenda de Vida

- Coni pidió el código de Agenda de Vida para mostrarlo en el portafolio. Se creó `codigo/agenda-de-vida/` con una **versión limpia** (`index.html`, `README.md` y `captura.jpg`). El proyecto tiene botón «Ver código» hacia esa carpeta en GitHub (`…/portafoliocfc/tree/main/codigo/agenda-de-vida`); **el enlace funciona cuando los cambios pasen a la rama principal**.
- **Qué se quitó de la versión original:** los compañeros de trabajo y su oficina dibujada, los clientes y sus colores, los pagos con montos reales, las citas personales y los datos que se agregaban al migrar. Quedó con datos de ejemplo (Estudio con Cliente A/B/C, pagos genéricos). Se probó en limpio, en computador y celular, sin errores y sin ninguna de esas palabras en el texto.
- Si Coni prefiere un repositorio propio (por ejemplo `agenda-de-vida`), basta crear uno vacío y subir esa carpeta; luego se cambia el enlace.

## Cambio del 14 de diciembre (8): fotos de Arbor

- Llegó el zip con las 48 fotos de los tableros Kit de Arbor. Se renderizaron de nuevo el tríptico elegido (B2), los posts, las historias y el perfil con la grilla (0 imágenes rotas). Los nombres de terapeutas siguen ocultos («Nombre»).
- **Hay retratos profesionales de personas reales del equipo de Arbor** (6 de las 48 fotos, de la página de equipo del cliente). Aparecen en los posts, en las historias y en la portada del carrusel. Coni pidió incluir las fotos de Arbor; **falta confirmar que Arbor y las terapeutas autorizan mostrar sus caras**. Si no, se desenfocan solo esos retratos (ids `02fcab…`, `1bf7a2…`, `2087d1…`, `80df39…`, `d7deea…`, `ae15a1…`).
- Las demás fotos (ambientes, manos, objetos, escenas) parecen imágenes generadas o de banco; no se pudo comprobar su origen.
- Portada del proyecto rehecha con el tríptico de Arbor con fotos.

## Cambio del 14 de diciembre (9): código visible en la página

- Coni pidió que el código **se vea en la página**, «aunque sea un pedacito del back». Las secciones de proyecto ahora pueden llevar extractos de código (`code` en el JSON: archivo, lenguaje, texto y una nota). Componente `CodeBlock`: panel plano, colores apagados, se recorre con teclado y no genera scroll horizontal de la página en celular.
- **DUIBHRÉ, «Por dentro: los datos»:** `src/data/db.ts` (base local con Dexie/IndexedDB) y `src/data/repositories/events.ts` (lectura por fechas y validación con Zod). Son extractos reales del repositorio, sin cambios.
- **Agenda de Vida, «Por dentro: el guardado»:** guardado en navegador y nube con respaldo, y cálculo del último día hábil con feriados de Chile. Son extractos reales **reformateados** (el original va en una sola línea), y la nota lo dice.
- Pendiente de Coni: si quiere un extracto del backend de Grado Cerrado (.NET). Hay que revisar en el repositorio de Astrid qué parte escribió ella.
