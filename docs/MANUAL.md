# Manual de Leónida Hoy

## Rutina diaria (5 minutos)

1. Con búsqueda web activada, ejecuta el prompt de abajo.
2. Copia `content/briefs/2026-11-14.json` como `content/briefs/<fecha de hoy>.json` y rellénalo con el resultado.
   - `change` = la línea de «qué cambió» (para fans); `plain` = la misma idea en palabras simples (para nuevos).
   - `biggest` = índice (0–4) de la historia más grande; `posts` = las 3 publicaciones.
   - `context` (opcional) = noticias de días anteriores que siguen siendo relevantes, con su fecha.
3. Haz commit y push a `main`. La portada, el archivo, el sitemap y el RSS se actualizan solos.
   El build falla a propósito si alguna historia no lleva fuente.

**Prompt:**

> Busca en la web las noticias de hoy sobre GTA VI.
> Mi audiencia: fans que siguen cada actualización y jugadores nuevos.
> Reglas: usa historias de las últimas 24 horas. Omite rumores sin fuente nombrada. Pon un enlace debajo de cada historia.
> Dame las cinco historias que importan a mi audiencia, con una línea cada una sobre qué cambió (y otra línea en palabras simples para nuevos). Luego escribe tres publicaciones cortas sobre la historia más grande, en palabras simples, listas para publicar. Devuélvelo en el formato JSON de `content/briefs/`.

## Monetizar con Google AdSense

1. La web está en la raíz de `leonidahoy.github.io`, así que `ads.txt` se publica en `https://leonidahoy.github.io/ads.txt`. Si algún día usas dominio propio, configúralo en **Settings → Pages → Custom domain** y cambia `siteUrl` en `site.config.json`.
2. Solicita AdSense con ese dominio. Cuando te den tu ID (`ca-pub-XXXXXXXXXXXXXXXX`), ponlo en `site.config.json → adsense.client` (o como variable del repo `ADSENSE_CLIENT`). Eso añade el script, la meta de verificación y genera `ads.txt`.
3. Activa **Auto ads** en el panel de AdSense. Si además creas bloques manuales, pega sus IDs en `adsense.slots` (`top`, `inFeed`, `sidebar`, `bottom`); los huecos ya están colocados y reservan espacio para no mover el diseño.
4. Para visitantes de la UE/Reino Unido, activa el mensaje de consentimiento en **AdSense → Privacidad y mensajes → RGPD** (es obligatorio un CMP certificado; el de Google es gratis).
5. Qué mira AdSense: contenido original y útil, que no se repita entre páginas, política de privacidad y navegación clara. Ver «Rechazo por contenido de poco valor».

## Rechazo por «contenido de poco valor» (24 de diciembre de 2026)
Google no dice qué páginas fallan. Al revisar la web, 420 de las 512 páginas eran resúmenes de noticias ajenas, listados o clips, y 419 cargaban anuncios. `noindex` las saca del buscador, pero no consta que las saque de la revisión de AdSense. Cambios:
- **Una página por día, no por noticia.** Las 324 fichas se han unido a su resumen (`storyFull` en `scripts/build.mjs`) y sus direcciones redirigen (`movedPage`).
- **Anuncios solo en contenido propio.** No se cargan en páginas `noindex` ni en las de `NO_ADS`. `check-site.mjs` impide publicar si una página `noindex` lleva anuncios.
- **La portada empieza por las guías y herramientas**; las noticias van después. Las guías destacadas se eligen en `HOME_GUIDES`.
- **Análisis con datos propios** en Vehículos y Precios (`scripts/analisis.mjs`): se recalculan solos al actualizar los datos.
- **Guías cortas ampliadas** (radio, coleccionables, Online, ediciones y consola) con tablas y cálculos propios. La sección `"type": "slack"` de una guía saca de `content/progreso.json` cuánto margen deja cada apartado del 100 %. En las tablas, `{dias}` y `{hoy}` se cambian al publicar por los días desde el lanzamiento y la fecha del día.
- **Antes de pedir otra revisión:** publicar estos cambios, enviar `sitemap.xml` en Search Console y dejar unas 2 semanas para que Google vuelva a leer la web. Pedirla varias veces seguidas sin cambios no ayuda.

## Buscadores

- **Títulos:** el nombre de la web solo se añade al título si cabe en unos 60 caracteres. Las fechas del sitemap son las reales de cada contenido; las páginas fijas (acerca, contacto, legales) van sin fecha.
- **Bing, Yandex y otros (IndexNow):** automático. Cada publicación avisa de las páginas que han cambiado en los últimos 2 días.
- **Google Search Console:** añade una propiedad «Prefijo de la URL» con `https://leonidahoy.github.io/`, elige verificación «Etiqueta HTML», copia el valor de `content="…"` en `googleSiteVerification` de `site.config.json`, publica, pulsa «Verificar» y envía `sitemap.xml` en «Sitemaps».

## Para que la web no se rompa
- **Antes de publicar**, `node scripts/check-site.mjs` repasa la web construida: enlaces, datos, código, títulos y sitemap. Si algo está mal, no se publica y se queda la versión anterior.
- **Cada 6 horas**, «Vigilar la web» (`.github/workflows/vigilar.yml`) abre todas las páginas públicas. Si algo falla, vuelve a publicar una vez y lo comprueba de nuevo. Si sigue mal, o si llevamos más de 3 días sin resumen nuevo, la ejecución falla y GitHub puede avisar por correo a quien tenga activados esos avisos.
- GitHub pausa las tareas programadas si el repositorio pasa 60 días sin cambios.

## Resumen automático

Una tarea programada de Claude se ejecuta cada mañana: busca las noticias de GTA VI de las últimas 24 horas, crea `content/briefs/<fecha>.json`, comprueba que la web se construye y lo sube a `main`.

## Pendiente

- [ ] AdSense → Privacidad y mensajes → Normativa europea (RGPD): crear y publicar el mensaje de consentimiento (política: `https://leonidahoy.github.io/privacidad/`; opciones Consentir, Gestionar opciones y No consentir).
- [ ] Esperar la aprobación de AdSense y activar «Anuncios automáticos».
- [ ] Search Console: añadir la propiedad `https://leonidahoy.github.io/` (etiqueta HTML, el código ya está en la web) y enviar `sitemap.xml`.
- [ ] AdSense: añadir el sitio `leonidahoy.github.io` en «Sitios» y solicitar revisión.

## Inglés

- La web se publica en español (`/`) y en inglés (`/en/`), enlazadas entre sí con `hreflang` para que Google muestre a cada visitante su idioma.
- Cada resumen diario lleva un bloque `"en"` con la traducción de `title`, `summary`, `lead`, `stories` (mismo número y orden: `tag`, `title`, `change`, `plain`), `posts` y `context` (`title`, `text`). Las fuentes y fechas no se repiten: se toman del original.
- La guía en inglés está en `content/guide.en.json` (misma estructura que `content/guide.json`).
- Textos de la interfaz: `scripts/i18n.mjs`. Para añadir otro idioma basta con otro bloque ahí, su guía y su bloque en cada resumen.
- La tarea diaria escribe los dos idiomas en el mismo paso.

## Más noticias y rumores

- `more` (opcional): noticias extra del día, mismo formato que `stories` (`tag`, `title`, `change`, `plain`, `sources`).
- `rumors` (opcional): solo los rumores más comentados y siempre con fuente con nombre. Cada uno lleva `title`, `change`, `plain`, `sources`, `who` (quién lo dice) y `reliability`: `alta` (insider con buen historial y verificado por un medio), `media` (medio fiable con fuentes anónimas) o `baja` (filtrador sin historial o dataminers).
- En el bloque `en`, `more` y `rumors` van en el mismo orden con `title`, `change`, `plain` (y `tag` / `who`).

## Secciones y páginas de detalle

- Menú: Hoy (`/`), Noticias (`/noticias/`), Rumores (`/rumores/`), Guía y Archivo; en inglés bajo `/en/`.
- Cada noticia (`stories` + `more`) y cada rumor se lee completo en el resumen de su día, con un enlace directo (`/resumen/<fecha>/#n-…`, `#r-…` para rumores) que sale del título. No cambies un título ya publicado: cambiaría su dirección.
- Campos opcionales por noticia o rumor: `detail` (2–3 frases con los detalles, redacción propia, nunca texto copiado del medio) y `why` (una frase: por qué importa). También en el bloque `en`.

## App en el móvil (iPhone y Android)
- La web se instala como app desde el navegador (no hace falta App Store ni Google Play). Guía para la gente: `/app/` y `/en/app/`.
- En el móvil hay una **barra de pestañas abajo** (Hoy, Noticias, Rumores, Notas, Guía). En las secciones se puede **deslizar a izquierda o derecha** para cambiar de pestaña; tocar la pestaña activa sube arriba del todo.
- Al entrar desde un móvil, a los pocos segundos (o en la segunda página vista) sale un panel **«Instala Leónida Hoy»** con los pasos de **su** dispositivo: iPhone con Safari, iPhone con Chrome/Firefox/Edge, Android (botón de instalar directo si el navegador lo permite) o aviso de «ábrelo en el navegador» si viene de Instagram, TikTok, Facebook…
- Si alguien pulsa «Ahora no», no vuelve a salir en 14 días. Nunca sale en ordenador, dentro de la app ya instalada ni en la página `/app/`.
- Dentro de la app: deslizar hacia abajo arriba del todo para actualizar, aviso cuando hay noticias nuevas y lectura sin conexión.

## Trucos (`/trucos-gta-6/` y `/en/gta-6-cheats/`)
- Los datos están en `content/trucos.json`. Cada truco lleva su secuencia de cruceta (`U`, `D`, `L`, `R`), qué hace, cómo se desbloquea y su estado: **coincide** (al menos 2 guías dan el mismo código) o **pendiente** (aún no está claro; sale sin código).
- La página dibuja cada botón con iconos propios. Tiene un selector **PS5 / Xbox** que se recuerda y que en el navegador de la Xbox se elige solo.
- La tarea programada busca trucos nuevos **cada lunes por la mañana** (instrucciones en `docs/TAREA-DIARIA.md`).
- `node scripts/check-trucos.mjs` valida el archivo: formato, fuentes, y bloquea fallos, trucos online, mods o hacks. Se ejecuta también al publicar, así que un truco mal escrito nunca llega a la web.
- En el móvil, **Trucos** ocupa la pestaña que antes era **Notas**. Notas sigue en la portada, en el menú de ordenador, en el pie y en la tarjeta «Guía».

## Guías (`/guias/` y `/en/guides/`)
- Páginas que no caducan, pensadas para Google: **consejos para empezar**, **cómo ganar dinero** (modo historia), **emisoras de radio** y **cuánto dura**. Más el índice de guías, que reúne también trucos, hora de salida, mapa, notas y lo básico.
- Los textos están en `content/guias.json`, en español e inglés. Cada guía tiene una respuesta rápida, secciones con diseño propio (consejos numerados, línea de tiempo, emisoras, barras de horas), preguntas frecuentes, fuentes y enlaces a las demás guías.
- La pestaña **Guía** del móvil y la del menú llevan ahora al índice de guías. La tarea diaria actualiza una guía cuando aparece un dato nuevo y confirmado.

## Secretos y descubrimientos · Parches y problemas
- **`/descubrimientos-gta-6/`** (`/en/gta-6-discoveries/`): easter eggs, guiños, curiosidades y detalles útiles que encuentran los jugadores, con su fuente y un filtro por categoría. Los datos están en `content/descubrimientos.json`.
- **`/parches-gta-6/`** (`/en/gta-6-patches/`): estado actual del juego, historial de actualizaciones y problemas (abiertos o resueltos) y qué hacer si tienes un fallo. Los datos están en `content/parches.json`.
- En la portada, el bloque **«Lo último del juego»** muestra los 3 descubrimientos más recientes y el estado del juego.
- La tarea diaria los renueva cada mañana con 2 búsquedas extra. `node scripts/check-juego.mjs` valida ambos archivos y bloquea spoilers, trampas online, filtraciones o contenido no apto para AdSense. Se ejecuta también al publicar.

## Estructura de la web (tras el lanzamiento)
- **5 secciones, iguales en móvil y ordenador:** Hoy · Noticias · Trucos · Secretos · Guías. Rumores está dentro de **Noticias**, con el selector «Confirmadas | Rumores»; se puede deslizar entre pestañas también desde Rumores.
- **Guías** (`/guias/`) agrupa todo lo demás en 3 bloques:
  - *Para jugar*: trucos, secretos, consejos, dinero, duración y radio.
  - *Estado del juego*: parches, notas y hora de salida.
  - *El juego y su mundo*: mapa y personajes, y lo básico.
- **Buscador** (lupa en la cabecera, o las teclas `/` o `Ctrl+K`). Busca en secciones, guías, trucos, secretos, parches, noticias y rumores, sin importar las tildes. El índice (`/search-es.json`, `/search-en.json`) se genera solo al publicar y se carga al abrir el buscador.
- **Migas de pan visibles** («Inicio › Guías › Trucos») en las páginas que están dentro de Guías.
- **Barra superior** tras el lanzamiento: muestra el estado del juego de `content/parches.json` y enlaza a Parches. Si todo va bien (`ok`), enlaza a las guías.
- **Tarjeta lateral «Para jugar»**: Trucos, Secretos, Parches, Consejos y Dinero. La cuenta atrás lateral ya solo sale antes del lanzamiento.
- **Pie en 3 columnas:** Actualidad, Para jugar y La web.

## Comunidad: clips y secretos
- La pestaña **Comunidad** abre **Clips** (`/clips-gta-6/`, `/en/gta-6-clips/`) y tiene un selector «Clips | Secretos».
- **Clips:** vídeos destacados de YouTube (también Shorts), TikTok y X, de creadores hispanohablantes (sobre todo de España) e ingleses. Se ven en la propia web con el **reproductor oficial** de cada plataforma, con crédito al autor y enlace al original. Nunca se descargan ni se vuelven a subir.
- **Privacidad y velocidad:** no se carga nada de YouTube, TikTok ni X hasta que se pulsa reproducir. Para YouTube se usa youtube-nocookie.com. Solo suena un vídeo a la vez, y las miniaturas de YouTube son opcionales («Mostrar miniaturas»). Explicado en la política de privacidad.
- **Datos:** en `content/clips.json` hay solo enlace, idioma, categoría y una frase propia. Al publicar en GitHub, la web pregunta a cada plataforma (oEmbed) el **título y el autor reales**, y **descarta** los vídeos borrados, privados, que no permiten insertarse o que son oficiales de Rockstar.
- `node scripts/check-clips.mjs` valida el formato, los enlaces admitidos, los duplicados y el contenido (sin spoilers, filtraciones, trampas online ni contenido +18).
- La tarea diaria añade **2–4 clips nuevos cada mañana** (instrucciones en `docs/TAREA-DIARIA.md`).
- En la portada se llega a los clips desde su acceso directo.

## Funciones para que la gente vuelva y comparta
- **Novedades en las pestañas.** Si una sección cambió desde la última visita (Noticias, Trucos, Comunidad o Guías), su pestaña muestra un punto rosa, que desaparece al entrar. Se calcula con una «firma» del contenido que genera la web al publicar y se guarda en el propio dispositivo.
- **Guardados.** Botón de marcador en noticias, rumores, guías, trucos, secretos y clips. Se ven en `/guardados/` (`/en/saved/`; enlace en el pie) y en el buscador cuando no se ha escrito nada. Se guardan solo en el dispositivo: sin cuentas ni datos personales. Esa página no se indexa.
- **Test «¿Cuánto sabes de GTA 6?»** (`/test-gta-6/`, `/en/gta-6-quiz/`): 10 preguntas al azar de `content/quiz.json`, con las opciones barajadas, explicación y enlace a la página con el dato. Al final muestra la nota, la mejor marca y botones para compartir (X, WhatsApp, Telegram o el menú del móvil). Se valida con `node scripts/check-quiz.mjs`.
- **Reto diario** en esa misma página: 5 preguntas al día, elegidas por la fecha e iguales para todos, con racha y un resultado de cuadrados para compartir. Sale solo de `content/quiz.json`; al añadir o quitar preguntas puede cambiar el reto de ese día. El número 1 es el del 26 de diciembre de 2026.
- **«¿Por dónde empiezo?»** en el índice de guías: orientación propia según la situación del jugador. Está en `content/paginas.json` (`guides.route`) y admite enlaces `[[texto|clave]]`.

## Para jugadores: «Mi 100 %» y guías de trofeos, coleccionables y Online
- **«Mi 100 %»** (`/progreso-gta-6/`, `/en/gta-6-progress/`): los 35 requisitos que pide el juego para el 100 %, por grupos, con botones de sumar y restar, «¿Qué hago ahora?» y «Ocultar lo completado». Se guarda en el dispositivo. Los datos están en `content/progreso.json` (`goal` = lo que pide el 100 %, `max` = lo que hay en el juego): no cambies los `id`.
- **Lista de los 55 trofeos** (dentro de la guía de trofeos): cada uno se marca al conseguirlo, y los 28 ocultos salen tapados. Los datos están en `content/trofeos.json`: no cambies los `id`.
- **Pasar a otro dispositivo:** un enlace lleva el progreso, los trofeos y los secretos marcados a otro móvil o a la app instalada. Va detrás de `#`, así que no llega a ningún servidor.
- **Buscador de vehículos** (`/vehiculos-gta-6/`, `/en/gta-6-vehicles/`): nombre, marca, coche real en el que se inspira, precio de matrícula y zonas. Los datos son de Leonida Bay (CC BY 4.0) y la licencia obliga a mantener el crédito de la página. Para actualizarlos: `node scripts/update-vehiculos.mjs`, que se detiene si cambia la licencia.
- **Coches reales** (`/coches-reales-gta-6/`, `/en/gta-6-real-cars/`): marcas reales y su equivalente en el juego. Sale sola de `content/vehiculos.json`; las marcas y las traducciones al español están en `scripts/reales.mjs`.
- **«Tu partida»** en la portada: progreso, trofeos, secretos, retos y el reto del día. Solo aparece si ya se ha marcado algo en ese dispositivo.
- **Índice de cada guía:** se genera solo con los títulos de sus apartados.
- **Imagen para compartir** (`assets/social/`): una por guía y herramienta. Si añades una guía o cambias su título, ejecuta `node scripts/build.mjs && node scripts/make-social.mjs`. Mientras no lo hagas, esa página usa la imagen general.
- **Precio por país** (`/precio-gta-6/`, `/en/gta-6-price/`): 63 países, PS5 y Xbox, edición estándar y Ultimate. Los datos son de Leonida Bay (CC BY 4.0) y la licencia obliga a mantener el crédito. Para actualizarlos: `node scripts/update-precios.mjs`, que se detiene si cambia la licencia o el archivo llega incompleto.
- **Retos** (`/retos-gta-6/`, `/en/gta-6-challenges/`): uno al día, igual para todos, y otros al azar. Son textos propios, en `content/retos.json`: no cambies los `id` y añade los nuevos al final.
- **Zonas del mapa** (`/leonida-mapa-personajes/`): cada zona enlaza sola a los vehículos y secretos que se han visto allí.
- **Qué hay en cada lugar** (en la misma página): explorador de barrios, pueblos e islas por condado, con vehículos, talleres, gimnasios, garajes y secretos, y «Ya he estado». Se construye solo al cruzar los datos de vehículos, secretos y las tablas de esas tres guías (`scripts/lugares.mjs`); si cambias el título de una de esas tablas, cámbialo también allí.
- El código de precios y retos está en `scripts/extras.mjs`.
- El código de las demás herramientas está en `scripts/tools.mjs`, `assets/tools.js` y `assets/tools.css`, que solo se cargan en sus páginas.
- **Guías nuevas:** «GTA 6 Online: cuándo sale» (con etiquetas Confirmado / Sin anunciar / Rumor), «Trofeos y logros» y «Coleccionables y 100 %».
- En la portada, «Mi 100 %» y el test aparecen como dos accesos destacados bajo las tarjetas.

## Novedades para atraer y retener visitas (diciembre de 2026)

- **Cronología de GTA 6** (`/guias/cronologia-gta-6/`): todas las fechas clave, del anuncio de 2022 al último parche. Lo próximo sale marcado como «Próximamente». La tarea diaria añade los hitos importantes.
- **GTA 6 vs GTA 5** (`/guias/gta-6-vs-gta-5-diferencias/`): comparativa punto por punto y qué cambia al jugar si vienes de GTA V.
- **Calculadora** en «¿Cuánto dura GTA 6?»: eliges por qué capítulo vas y las horas que juegas a la semana, y te dice cuánto te queda y en qué fecha acabarías. Si pones una fecha límite, cuánto hay que jugar al día. Las horas (`h`) y lo que ocupa cada capítulo (`chapters`, en %) están en la guía `duracion`; si cambian, cambia también las tablas de `duracion` y `misiones`, la de coste por hora de `ediciones`, `comparativa`, `faq`, el test y la guía rápida.
- **«Lo he encontrado»** en Secretos: cada jugador marca los secretos que ya ha visto (se guarda en su dispositivo), puede ocultarlos y el total aparece también en «Mi 100 %».
- **Guías más útiles** en la portada: una fila de accesos directos a las guías con más búsquedas.

## Guías de juego, descarga y bingo (24 de diciembre de 2026)
- **Ocho guías nuevas**: policía, garajes y casas, guardar partida, viaje rápido, actividades, caza y pesca, gimnasios, y gasolina y talleres. Están en `content/guias.json`, como las demás.
- **Enlaces dentro del texto:** en los párrafos y consejos de una guía escribe `[[texto que se ve|clave]]`. La clave es `g:<id de guía>` (por ejemplo `[[perder a la policía|g:policia]]`) o una página (`cheats`, `progress`, `patches`, `reals`, `vehicles`, `prices`, `dares`, `download`, `bingo`…). Si la clave no existe, la web no se construye. No valen en `quick`, `lead` ni `faq`.
- **Tablas:** sección `"type": "table"` con `head`, `rows`, `num` (columnas de cifras, contando desde 0) y `note` opcional. Google las puede mostrar como respuesta.
- **Asistentes:** sección `"type": "decide"` con `questions` (texto y opciones) y `results`. Cada resultado lleva en `if` las opciones con las que sale, y gana el primero que se cumple. Si una combinación se queda sin respuesta, la web no se construye. Hay uno en la guía de PC y otro en la de ediciones.
- **Calculadora de dinero:** sección `"type": "goal"` de la guía de dinero. `goals` son las cosas que comprar con su precio (los de los garajes salen de la guía de garajes: si cambian allí, cámbialos aquí) y `methods` lo que paga cada método (`lo` y `hi`) y desde qué capítulo (`from`; 5 = final del 4).
- **Guías relacionadas:** cada guía enlaza a seis, elegidas en `RELATED` (`scripts/build.mjs`). Al crear una guía, añádela ahí y en las listas de las que se le parecen.
- **Calculadora de descarga** (`/descarga-gta-6/`, `/en/gta-6-download-time/`): tamaño, tiempo según la conexión y si cabe en la consola. Los datos están en `content/descarga.json`.
- **Bingo** (`/bingo-gta-6/`, `/en/gta-6-bingo/`): cartones para jugar o ver directos. El enlace lleva el número del cartón. Las casillas están en `content/bingo.json`: añade las nuevas al final y no cambies el orden, o cambiarían los cartones ya compartidos.
- El código de las dos está en `scripts/jugar.mjs` y al final de `assets/tools.js`.
- **Armas:** no hay guía de armas a propósito, por las normas de AdSense que seguimos.

## Minijuegos (29 de diciembre de 2026)
- **`/minijuegos-gta-6/`** (`/en/gta-6-mini-games/`): once juegos en una sola página, a pantalla completa en el móvil. La fuga, Reparto exprés, Noche en el pantano, Galería de tiro, Salto mortal, Caja fuerte, Palabra del día, ¿Qué coche es?, ¿Más o menos?, Parejas y Teclea el truco. Cada uno tiene su enlace (`#fuga`, `#caja`, `#palabra`…).
- **Una sola página a propósito**, por la revisión de AdSense: no crees una página por juego. No lleva anuncios (`NO_ADS`), porque Google no los quiere pegados a los mandos de un juego.
- **Para que la gente vuelva:** misión del día (rota entre los once juegos, según la fecha), rango por puntos, récords y racha. Todo en el dispositivo, en `lh-juegos`.
- **Dónde salen:** menú de ordenador, portada («Juega un rato»), pie, buscador, índice de guías, y la tira con la misión de hoy al final de cada guía y de cada resumen (`playStrip`).
- **Datos:** las palabras están en `content/juegos.json`; los coches y precios de matrícula salen de `content/vehiculos.json` (crédito obligatorio) y los códigos de `content/trucos.json`, sin los de armas ni combate.
- **Código:** textos y dibujos en `scripts/juegos.mjs`; juegos en `assets/games.js` y `assets/games.css`, que solo se cargan ahí. Los objetivos de las misiones están en dos sitios que deben coincidir: `mission` (texto) y `GOAL` (cifra). La cuenta de días está en `games.js` y en `app.js`: si cambias una, cambia la otra.
- **Juegos de acción** (reparto, pantano, galería y saltos): en `assets/games-accion.js`, sobre un motor común (`arena`) con pausa, mando táctil y teclado. Se dispara a animales de dibujo, latas y dianas, sin personas ni sangre: mantenlo así por las normas de AdSense.
- Todo es dibujo propio: nada de imágenes, música ni sonidos del juego.

## Temas de color y ajustes de vista
- Botón de la **paleta** en la cabecera (también en la portada, «Elige el color de la web», y en el pie). Abre un panel con: tema de color, modo (automático, claro u oscuro), tamaño de letra, noticias amplias o compactas, lectura fácil, más contraste y sin animaciones. Se guarda solo en el dispositivo.
- **6 temas**, cada uno en claro y oscuro: Neón (el de siempre), Atardecer, Océano, Manglar, Grafito (negro puro en oscuro) y Papel.
- Los colores y los textos del panel están en `scripts/vista.mjs`. Para añadir un tema basta con copiar un bloque de `PALETTES` y ponerle nombre en español e inglés: el panel, la portada y el CSS salen solos.
- Al escribir CSS nuevo, usa las variables de color (`--bg-2`, `--text`, `--pink-ink`, `rgba(var(--pink-rgb), 0.3)`…) y `rem`, para que funcione con todos los temas y tamaños de letra.

## Diseño (24 de diciembre de 2026)
- El aspecto de toda la web está en `assets/diseno.css`, que se publica dentro de `styles.css`, detrás de él. `styles.css` conserva la estructura de cada pieza. El CSS nuevo de aspecto va en `diseno.css`.
- **Criterio:** todas las tarjetas son la misma pieza (fondo liso, un borde fino y sombra suave), el color solo donde informa y un único degradado: el botón principal. Sin bordes de colores, brillos de neón ni etiquetas en mayúsculas.
- **Transiciones:** al cambiar de página, la cabecera, las pestañas y la nieve se quedan quietas, la página vieja se va antes de que se lea la nueva, solo se desliza el contenido (nunca los fondos) y la marca de la sección activa viaja de una pestaña a otra (`nav-ind` y `tab-ind`). Si la red va lenta, sale una línea fina de carga.
- **Ritmo:** el aire entre secciones es siempre el mismo y lo pone el final de `diseno.css` («pulido fino»), no cada página. Los iconos son dibujos propios de trazo (`gIcon`, `uiIcon`, `zoneIcon` en `scripts/build.mjs`), nunca emojis.
- **Ojo:** `tools.css` se carga después de `diseno.css`. Para cambiar el aspecto de una herramienta desde `diseno.css`, la regla empieza por `main`.
- **`content-visibility` solo en Chromium** (clase `cr` en `<html>`): en el motor de Safari las fichas salen vacías al bajar deprisa. En Trucos, `app.js` mide antes cada ficha (`.cheat.medida`). Si algo cambia el alto de las fichas, hay que volver a medirlas o los saltos a cada sección se descolocan.
- **Noticias y rumores:** se abren con los 6 últimos días; «Ver días anteriores» añade 6 más y, al volver atrás, siguen abiertos. Sin JavaScript se ven todos.

## Tema «Invierno»
- Entra solo en las fechas de Navidad si el visitante no ha elegido otro color, en claro y en oscuro. Colores en `PALETTES.invierno` (`scripts/vista.mjs`); ciudad, dunas y cielo en `scripts/navidad.mjs`, dibujo propio.
- Al quitar la nieve se vuelve a Neón. En temporada, «Invierno» también se puede elegir en el panel. Fuera de temporada no sale.
- El gorro solo sale hasta el 6 de enero.

## Navidad con nieve
- Sale sola del **1 de diciembre al 14 de febrero** (ambos incluidos), según la fecha del dispositivo del visitante, todos los años. Las fechas están en `site.config.json` → `navidad` (`desde` y `hasta`, formato `MM-DD`). Para quitarla del todo, borra ese bloque.
- **Decoración:** luces en la cabecera, gorro en el logo y una palmera con luces en la portada (en ordenador), y un paisaje nevado encima del pie. El saludo «¡Felices fiestas!» solo sale hasta el 6 de enero.
- **Nieve:** un manto liso sobre la barra de abajo y copos en la portada, detrás del texto. El manto se hunde con el dedo o el ratón, se sacude al agitar el móvil y, al inclinarlo unos 12° o más, resbala hacia ese lado. Después vuelve a cuajar. No hay nieve sobre las tarjetas a propósito: en el iPhone se movía con retraso al desplazar.
- Al cambiar de sección, la nieve sigue donde estaba (`view-transition-name: lh-nieve`).
- Se pone y se quita con el botón del **copo** de la cabecera o en el panel de la paleta. Se recuerda en el dispositivo.
- **iPhone y iPad** solo dejan leer el giro con permiso: sale el aviso «Mover la nieve al girar». Si se rechaza, la nieve cae igual pero recta.
- Por debajo de la portada (o del título de cada página) no caen copos, salvo en los márgenes de las pantallas anchas.
- La nieve no se pinta encima de los anuncios (el manto se retira si pasa uno por debajo) y no se mueve si el visitante pide menos animaciones.
- Se pinta en lienzos 2D colocados con CSS, sin WebGL. Si el móvil va justo, baja sola el número de copos.
- **Probar como en un iPhone:** en Ubuntu, `gir1.2-webkit2-4.1` permite abrir la web con WebKit, el motor de Safari. Chromium no enseña los mismos fallos.
- Código: `scripts/navidad.mjs` (fechas, textos y dibujos), `assets/navidad.js` (nieve) y el final de `assets/styles.css`.
