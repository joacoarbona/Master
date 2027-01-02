# joaco.org

SPA en React + Vite que sirve de portada (El Gabinete) y enlaza a los HTML
independientes alojados en /public.

## Estructura
- src/            → componentes React (.tsx). Se COMPILAN, nunca se suben tal cual.
- public/         → HTML autocontenidos. Se copian tal cual a la raíz del sitio.
  - /gabinete/    → dossiers, simuladores, navigator
  - /fiesta/      → juegos del cumpleaños
  - /proyectos/   → wayra, cybercab
- dist/           → resultado de `npm run build`. ESTO es lo que se publica.

## Desarrollo local
    npm install
    npm run dev        # abre http://localhost:5173

## Añadir un nuevo HTML
1. Copia el fichero a public/gabinete/ (o la carpeta que toque).
2. En src/ElGabinete.tsx sustituye un slot(n) de DEFAULT_WORKS por
   { id, title, description, kind, initial, href: "/gabinete/mi-fichero.html" }.
3. Commit y push (Vercel) o `npm run build` y re-subir dist/ (IONOS).

## Despliegue A — Vercel (recomendado)
1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → Add New Project → importa el repo. Vercel detecta Vite solo
   (build: `npm run build`, output: `dist`). Deploy.
3. En el proyecto → Settings → Domains → añade joaco.org.
4. En el panel DNS de IONOS, crea los registros que Vercel te indique
   (un registro A para joaco.org y un CNAME para www). NO toques el registro
   de diario.joaco.org: los subdominios son independientes y seguirá
   funcionando donde está.

## Despliegue B — IONOS (hosting estático)
1. En tu máquina: `npm install && npm run build`.
2. Sube TODO el contenido de dist/ (no la carpeta src) a la raíz web de
   joaco.org por SFTP o el gestor de archivos de IONOS.
3. Cada vez que cambies algo: repetir build y re-subir dist/.

En ambos casos las URLs quedan:
  joaco.org                          → El Gabinete
  joaco.org/#/proyectos              → hub de proyectos
  joaco.org/#/fiesta                 → hub de la fiesta
  joaco.org/gabinete/pension_simulator.html  → HTML directo (compartible)

## Añadir una APP REACT (.jsx / .tsx de artefactos de Claude)
1. Copia el fichero a src/works/ con un nombre limpio (p.ej. MiApp.jsx).
2. En src/App.tsx añade una línea al registro APPS:
     "mi-app": lazy(() => import("./works/MiApp.jsx")),
3. Añade su tile en ElGabinete.tsx o ProjectsMenu.tsx con href "#/app/mi-app".
4. Si importa una librería nueva, npm install <libreria>.
5. git push (Vercel recompila solo).

Dependencias ya instaladas: recharts, lucide-react, @supabase/supabase-js, tailwindcss.

## Isla de Valdecañas (juego 3D multijugador)
- Vive en public/valdecanas/ (index.html + data/). URL: joaco.org/valdecanas/
- Se genera desde el repositorio joacoarbona/valdecanas (scripts/build_joaco.py):
  no se edita a mano aquí.
- Multijugador sin servidor propio: salas con código de 6 caracteres; los
  mensajes viajan cifrados (AES-GCM, clave derivada del código) por dos
  servidores MQTT públicos a la vez (EMQX y HiveMQ). La voz va directa entre
  navegadores (WebRTC). Enlace de invitación: joaco.org/valdecanas/?sala=CODIGO
- Versión HD en public/valdecanas-hd/ (joaco.org/valdecanas-hd/): el mismo juego, con las mismas salas, y gráficos
  nuevos. Solo lleva la página, el service worker y los iconos: los datos son los de public/valdecanas/data/.

## Batería a compás (juego de batería)
- Vive en public/bateria/ y se edita a mano: index.html lleva todo el código, sin compilación ni librerías.
  URL: joaco.org/bateria/ (una lección concreta: joaco.org/bateria/#leccion-5).
- No usa IA ni servidor: los sonidos y las bases se generan con Web Audio y las marcas se guardan en localStorage
  (clave bateria-a-compas-1).
- Entradas: pantalla, teclado, mandos (Gamepad API; en iPhone y iPad hace falta un toque para encender el sonido) y MIDI
  (Chrome, Edge o Firefox en ordenador, y Chrome en Android; no existe en iPhone ni iPad).
- Se instala como app y abre sin conexión con el sw.js general: guarda la página y los <link data-sw>.
- Curso: tabla NIVELES del script (8 niveles, 27 lecciones y 19 canciones). Cada compás son 16 casillas por pieza, o 12 si va en
  tresillos, y «x» es un golpe. Las canciones se escriben por partes con cancion(): acordes, ritmo y melodía con letras (C D E…,
  «:n» la duración en casillas). Un compás que no cuadra da error al abrir la página. No cambies los id: son la clave del progreso.
- Los Beatles: tabla DISC (canción, velocidad aproximada y ritmo) y RIT (cuatro ritmos comunes, con tres pasos de dificultad).
  No hay audio, melodías ni partes de batería de los discos; no las añadas, porque tienen derechos de autor.
- «Con la canción»: pulso() busca el pulso de un archivo del usuario, sin subirlo, y la guía lo sigue aunque el tempo se mueva.
  Si la música suena en otro sitio, el usuario marca ocho golpes y la guía se ajusta a los suyos (golpePulso y sigue).
- Las melodías conocidas son de dominio público; «Carretera», «Verbena» y «Chiringuito» son propias.

## Piano a compás (juego para aprender piano)
- Vive en public/piano/ y se edita a mano: index.html lleva todo el código, sin compilación ni librerías.
  URL: joaco.org/piano/ (una pieza concreta: joaco.org/piano/#alegria).
- No usa IA ni servidor: la banda se genera con Web Audio y las marcas se guardan en localStorage (clave piano-a-compas-1).
- El sonido del piano son 21 notas de Salamander Grand Piano, de Alexander Holm (CC BY 3.0), en base64 al final de
  index.html (id «grabaciones»). La licencia obliga a mantener el crédito de la Guía. Si no se cargan, suena un piano de reserva.
- Entradas: pantalla, teclado, piano digital por MIDI (USB o Bluetooth; Chrome, Edge o Firefox en ordenador y Chrome en Android,
  no existe en iPhone ni iPad) y piano acústico por el micrófono, de nota en nota y sin grabar ni enviar nada.
- Se instala como app y abre sin conexión con el sw.js general, igual que la batería.
- Curso: tabla NIVELES del script (5 niveles, 15 lecciones y 21 canciones). La melodía va con letras (C D E…, «:n» la duración),
  y el número de dedo se calcula solo, salvo donde se corrige a mano. Un compás que no cuadra da error al abrir la página.
  No cambies los id: son la clave del progreso.
- Las melodías conocidas son de dominio público; «Chiringuito» es propia.

## Ronda, dos tiempos (juego 3D)
- URL: joaco.org/ronda/. Lo que se sirve es public/ronda/index.html, un solo fichero que NO se edita a mano:
  se cambia en juegos/ronda/src/ y se monta con `npm run ronda`.
- No usa IA ni servidor: la partida se guarda en localStorage (clave ronda-dos-tiempos-1). Se instala como app y abre sin
  conexión con el sw.js general, igual que el piano.
- Se puede jugar con los dedos, con teclado y ratón o con mando. La calidad se adapta sola al dispositivo (QL en 80-motor.js).
- Dos épocas en el mismo terreno: 1 es hoy, 2 es el siglo XV y 0 vale para las dos. Cada malla, bloque sólido o personaje
  lleva la suya.
- Coordenadas: metros en el plano enderezado (X a la derecha, Y hacia abajo, 1412 × 1332). En el mundo, x = X − 590 y
  z = Y − 1012, con el Puente Nuevo en el origen.
- Qué hay en cada fichero de src/: 02 terreno y caminos, 04 materiales, 06 piezas de construcción, 07 casas, 08 tierra y
  paredes del Tajo, 10 a 12 monumentos (11 hoy, 12 siglo XV), 13 vegetación, 14 gente y caballos, 15 controles, cámara y
  movimiento, 16 sonido, 17 textos (lugares, azulejos, glosario y guía), 18 cuaderno y plano, 19 juegos de ingenio,
  20 personajes y misiones (tabla MIS), 21 plaza de María Auxiliadora, 22 a 25 casas por dentro, 26 callejón y casa de la
  piscina, 27 edición de la página, 90 arranque y calidad.
- Nueve casas se pueden visitar: hoy, el Parador, la sala del Puente Nuevo, la Casa del Rey Moro, la casa de la piscina (zaguán y
  azotea) y el despacho y la bodega de Pérez-Urruti; en el siglo XV, la torre de la alcazaba, la Casa del Gigante y el palacio de Abomelic. Están en el paseo y en
  Ronda a tu aire.
- Bodegas Pérez-Urruti (25-bodegas.js): cerraron hace muchos años. El despacho está donde consta la sede de la sociedad, en María
  Cabrera 25; la dirección de la bodega no se ha encontrado y está en el borde del mapa más cercano al polígono El Fuerte. La
  chimenea de verdad está en la calle Montellano. Etiquetas y rótulos, dibujados a partir de dos botellas; los edificios son
  inventados, y las fechas y cifras salen de fuentes publicadas.
- Viajeros (AVS en 15-play.js): Constanza, Casilda y Joaquín, con su talla (s) y su modelo en 14-people.js (n1 a n3 hoy,
  pn1 a pn3 en el siglo XV). Bandolero y Astrónoma se abren con azulejos.
- La plaza de María Auxiliadora no sale del cartel: está medida sobre fotos de la calle y del aire que mandó Joaquín
  (sept. 2017; solo como referencia, no hay ninguna imagen de Google en el juego ni en el repositorio). Tiene ejes propios
  (pzP y pzL: x a lo largo de la plaza, z hacia el Tajo). PZQ son las casas del cartel que se quitan, PZC las plantas de los
  edificios nuevos, PZB los macizos del jardín; plazaSuelo pinta el empedrado y plazaPlano corrige calles y plano.
- El callejón (calles José María Holgado y Marqués de Moctezuma) y la casa blanca con piscina en la azotea (26-callejon.js) también
  están hechos a partir de fotos. TAPIA es la tapia del colegio, CALLEJA la franja de piedra del suelo y PCI la piscina.
- Botón «Buscar actualizaciones», en los Ajustes de los tres juegos (27-edicion.js): montar.mjs pone en cada página su edición (huella
  del contenido y día) y deja la misma en edicion.json, al lado. Si la de la web es otra, el botón la trae y recarga. Los dos ficheros
  se suben juntos.
- 00-data.js (manzanas, casas, calles y suelo) sale de las dos fotos del cartel turístico con juegos/ronda/mapa/hacer.sh.
  Las fotos no están en el repositorio.
- Pruebas (Python con Playwright): juegos/ronda/pruebas/a_pie.py comprueba que se llega andando a todos los lugares y
  personajes, historia.py juega las nueve misiones y casas.py entra en las nueve casas y edicion.py prueba el botón de actualizar. Pásalas después de tocar casas, murallas o caminos. Usan
  public/ronda/index.html: monta antes el juego con `npm run ronda`.
- Los nombres del 1 al 34 son los de la guía de la Junta de Andalucía; del 36 al 43, por su posición en el plano. Faltan el
  35, el 42 y el 44, que en la foto no se identifican.
- Licencias de las letras y de three.js en public/ronda/LICENCIAS.txt.

## Gran Premio de Ronda (karts, juego 3D)
- URL: joaco.org/ronda-karts/. Usa la misma ciudad que el paseo: `npm run ronda` monta los dos juegos (o uno solo:
  `node juegos/ronda/montar.mjs karts`). public/ronda-karts/index.html NO se edita a mano.
- El motor común está en src/ (80-motor.js levanta el mundo, 81-dibujo.js el plano y los retratos). Lo propio de los karts,
  en juegos/ronda/karts/: 51 circuitos, 52 decorado, 53 karts y pilotos, 54 física, 55 objetos, 56 rivales, 57 carrera,
  58 efectos, 59 cámara, 60 mandos, 61 sonido, 62 red, 63 iconos, 64 pantallas, 65 inclinar, 66 pantalla partida y 90 arranque.
- Circuitos (tabla CIR en 51-pista.js): se dan puntos de paso en el plano y el trazado sigue las calles, se centra y mide solo
  el hueco entre muros. Un tercer dato 1 es línea recta y 2 es un tramo volando. Las farolas, los bancos y los árboles que
  estorban no se ponen (DESPEJA).
- Salas (juegos/ronda/sala/30-sala.js): hasta ocho personas con un código de seis caracteres o el enlace ?sala=CODIGO. Los
  mensajes van cifrados con el código por dos servidores MQTT públicos y no se guarda nada. Quien manda en la sala mueve a los
  pilotos del juego; cada persona decide si le han dado. En los artefactos de Claude no hay salas (bloquean la conexión).
- Girar inclinando (65-inclina.js): en Ajustes, solo en móviles y tabletas. Mide cuánto se ladea la pantalla respecto al horizonte
  (evento deviceorientation). El iPhone y el iPad piden permiso cada vez que se abre el juego.
- Pantalla partida (66-partida.js): de dos a cuatro en el mismo aparato, con los dedos en una tableta, con el teclado (dos) o con
  mandos. En la tableta, juntos o uno enfrente del otro. En una sala de dos a cuatro, un ajuste enseña también la pantalla de los
  demás. Cada trozo es una vista entera de la ciudad: con tres o cuatro se dibuja con menos sombras y menos público.
- Voz (juegos/ronda/sala/31-habla.js), aquí y en Ronda a tu aire: micrófono, que empieza apagado, y altavoz. Va directa de un
  dispositivo a otro (WebRTC) y, si la red no deja, por la propia sala con calidad de teléfono. No se graba.
- Ajustes, copas, tiempos y la sombra del contrarreloj se guardan en localStorage (clave ronda-karts).
- Lo que comparten los juegos de coches está en juegos/ronda/comun/ (calles, taller de vehículos, chispas, música y cambio de siglo).
- Pruebas, en juegos/ronda/pruebas/: karts.py (rivales, campeonato y fotos), partida.py (pantalla partida e inclinar), salas_karts.py (tres personas en una sala) y salas_voz.py (hablando).
- Notas para seguir en otra conversación y bloques pendientes: juegos/ronda/CLAUDE.md.

## Ronda a tu aire (mundo abierto, juego 3D)
- URL: joaco.org/ronda-libre/. Tercer juego sobre la misma ciudad, para niños: se cogen los vehículos que llevan una llave
  encima, la gente se aparta de un salto y las abolladuras saltan solas. En el siglo XV los coches son carros y la moto, caballo.
- Hay día y noche, tres emisoras de radio y municipales que persiguen a quien asusta a la gente o choca.
- Diez encargos (pan, churros, taxi, carreras, fotos y recados entre siglos), monedas, taller de pintura, plano y álbum. Juegan
  Constanza, Casilda, Joaquín, Carlitos, Juan, Pilar y Bea; los tres últimos van con Tabú, un Jack Russell.
- Cinco trajes de superhéroe: Stick (Constanza), Aqua y Sol (Casilda), Turbo (Joaquín) y Escarcha (Carlitos). Vuelan, cada uno con
  dos poderes, y hay seis hazañas contra el reloj, tres de hoy y tres del siglo XV, con medallas.
- Salas para ocho con código o enlace ?sala=CODIGO, con el mismo sistema que los karts: verse por la ciudad, ir de pasajero,
  hablar, saludar, jugar al pillapilla y echar carreras.
- Lo propio está en juegos/ronda/libre/ (qué hay en cada fichero: juegos/ronda/CLAUDE.md).
  public/ronda-libre/index.html NO se edita a mano: se monta con `npm run ronda`.
- Ajustes y partida en localStorage (claves ronda-libre y ronda-libre-fotos). Pruebas, en juegos/ronda/pruebas/: libre.py,
  heroes.py, casas.py y salas_libre.py.

## Pendiente de configurar
- Documentos de la cuenta (#/app/documentos): para sincronizar el progreso, ejecutar
  supabase/app_store.sql y seguir supabase/DOCUMENTOS.md. Sin eso funciona en cada dispositivo.
- Suscripciones (#/app/suscripciones): para sincronizar entre dispositivos, seguir
  supabase/SUSCRIPCIONES.md (SQL + variables VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
  en Vercel). Sin eso funciona igual, guardando solo en el navegador.
- MortgageSimulator: poner SUPABASE_URL y SUPABASE_ANON_KEY reales en
  src/works/MortgageSimulator.jsx (líneas ~25-26) para que guarde datos.

## Persistencia entre sesiones (localStorage)
Sin base de datos: los datos viven en el navegador del dispositivo.
- DCOS Navigator: portfolio completo (autoguardado) — vía polyfill window.storage
- Blondie Macro: escenarios guardados por el usuario — vía polyfill window.storage
- AI Product Tycoon: la partida se guarda sola en cada turno (clave joaco-tycoon-v1)
- Simulador Hipotecario: configuración y previsión Euríbor (joaco-hipoteca-*)
El polyfill está en src/storage-polyfill.ts: cualquier app futura que use
window.storage (artefactos de Claude con persistencia) funcionará sin cambios.
Nota: por navegador/dispositivo. Para sincronizar entre dispositivos, Supabase.
