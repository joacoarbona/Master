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
