# Juegos de Ronda: notas para Claude

Léelo entero antes de tocar nada: es corto a propósito. Al cerrar un bloque se corrige lo que haya cambiado y se marca el
bloque como hecho; **no se añade un diario** y no pasa de 12 KB. El repo es público: aquí y en los juegos, solo los nombres de
pila de los personajes.

## Cómo se trabaja
- Mensajes cortos en español. Un bloque por conversación, por su código (RL1, RL2…). Si el alcance está claro aquí, se hace sin
  preguntar. Hay que gastar poco: lee solo los ficheros que pide el bloque.
- **No leas** `src/00-data.js` (1,2 MB), `vendor/three.iife.js` ni `public/ronda*/index.html` (2,3 MB, generados).
- Las líneas del código son muy largas: usa `cut -c1-400` o busca con `grep -o`.

## Estado a 31 de diciembre de 2026
| Juego | Dónde | Cómo está |
|---|---|---|
| Ronda, dos tiempos (paseo y misiones) | joaco.org/ronda | Publicado |
| Gran Premio de Ronda (karts con salas) | joaco.org/ronda-karts | Publicado. Falta probarlo en un móvil de verdad y con dos dispositivos en la misma sala |
| Ronda a tu aire (mundo abierto) | joaco.org/ronda-libre | **Sin empezar: bloques RL1 a RL4** |

## Dónde está cada cosa (juegos/ronda/)
- `src/`: la ciudad y el paseo. Útiles aquí: 02 terreno (`hAt` altura, `sdAt` distancia al borde del Tajo, PATHS, DECKS),
  05 choques (`groundY`, `pushOut`, `insideSolid`, `camRay`), 14 gente (`makeCrowd`, `put`, `buildNPC`, `updateNPC`, caballos),
  15 a pie (`initInput`, `readInput`, `stepPlayer`, `CAM`, `drawPlayer`, `AVS`), 16 sonido (`AU`), 80 motor (`mundo`, `QL`,
  `POST`, `eraNow`), 81 dibujo (`muneco` retratos, `drawPlan` plano).
- `comun/`: lo que comparten los juegos de coches. 40 calles (`grafo`, `camino`, `hueco`), 41 taller (`Taller` para modelar,
  ruedas `RGEO`, `matKart`, pilotos `PIL`, pinturas `PINT`), 42 chispas (`CHI`), 43 música (`MUS`), 44 cambio de siglo (`SIGLO`).
- `sala/30-sala.js`: salas con código. `SALA.crea()`, `.entra(cod)`, `.sale()`, `.di({t:'tipo',…})`, `.en.tipo=(persona,msj)=>…`,
  `.cambia(ficha)`, `.mando()`, `.G` (los demás), `.enlace()`. `SALA.juego` separa los canales; `SALA.prisa=1` durante la partida.
- `karts/`: el Gran Premio, buen modelo para copiar: 54 física, 59 cámara, 60 mandos y ajustes, 61 sonido, 62 red
  (envío diez veces por segundo e interpolación), 64 pantallas, 90 arranque y bucle, `index.html` estilos.
- `montar.mjs`: une todo en un fichero por juego. `npm run ronda` monta todos; `libre` ya está previsto y se monta solo en cuanto
  exista `libre/index.html`.

## Reglas que no se ven a simple vista
- Todo acaba en **un solo script**: ningún nombre de primer nivel puede repetirse entre src, sala, comun y la carpeta del juego.
- Unidades: metros. Plano (X,Y) → mundo x = X − 590, z = Y − 1012; y es la altura. Rumbo `ya`: adelante es (sen ya, cos ya) y
  aumenta hacia la izquierda.
- Épocas: 1 hoy, 2 siglo XV, 0 las dos. `eraNow(e)` la deja puesta; `SIGLO.cruza` hace la onda.
- Con `Kit` se acumula geometría: hay que llamar a `flushBatches(scene)` después. `DESPEJA` (función) quita farolas y árboles de
  donde estorben, y va antes de `mundo()`.
- Rendimiento en móvil: `updateVeg` solo cada 12 a 18 m, sombras con `sunFollow`, copias instanciadas para lo repetido. Un
  fotograma ronda los 0,9 M de triángulos y 250 llamadas; no subas de ahí.
- Los efectos de pantalla, con animaciones CSS y no con requestAnimationFrame: las pruebas lo anulan y mueven el juego con
  `tick(dt,ms,dibuja)`.
- `index.html` lleva bloques `<!-- web -->` y `<!-- artefacto -->`; en los artefactos de Claude no hay salas.
- Three.js va recortado. Si falta una clase: añádela a `vendor/entry.js` y, en una carpeta temporal con ese fichero,
  `npm i three@0.180.0 esbuild && npx esbuild entry.js --bundle --minify --format=iife --global-name=THREE --legal-comments=none
  --outfile=RUTA/vendor/three.iife.js`.
- Nada de marcas ni personajes ajenos en nombres, textos o dibujos.

## Probar (en juegos/ronda/pruebas, con `CHROME=/usr/bin/google-chrome` y después de montar)
- `karts.py rivales | copa | vista CIRCUITO n | cenital X Y ANCHO ÉPOCA`: simulación, campeonato entero y fotos. La cenital sale
  con cuadrícula del plano y sirve para situar cosas; con `JUEGO=ronda-libre` funciona en el juego nuevo.
- `salas_karts.py`: tres personas en una sala con un servidor de mentira (19 de 19). `salas.py` es la base para otro juego.
- `a_pie.py` (41 de 41 hoy, 29 de 29 en el siglo XV): pásala si tocas `src/`.
- El navegador de la nube no tiene WebGL2: allí solo se comprueba que la página responde.

## Publicar
1. `npm run ronda` y `npm run build` en joaco-org. 2. Rama desde origin/main, PR por la API y squash. 3. Esperar el
`success` de Vercel en `commits/SHA/status` y abrir www.joaco.org/… 4. Juego nuevo: carpeta en `public/` con iconos, og.jpg y
manifest (copia los de ronda-karts), casilla en `src/ProjectsMenu.tsx` y sección en README.md.

## Mundo abierto: decisiones ya tomadas
Pidió «otra versión tipo GTA». Se hace **para niños**: sin armas, sin golpes a personas y sin robos. La gente salta a un lado, los
coches se abollan en broma y los que se pueden conducir llevan la llave puesta («te lo presto»). Título «Ronda a tu aire», carpeta
`libre/`, ajustes en localStorage `ronda-libre`. Viajeros: Constanza, Casilda y Joaquín, como en el paseo. La gracia propia es el
**astrolabio**: en el siglo XV los coches pasan a ser caballos y carros, y cambiar de siglo sirve para escapar o atajar.
Aspecto propio, distinto del rojo de lunares de los karts: señales de carretera (azul, blanco y amarillo) con las mismas letras.

### RL1 · Conducir por Ronda — pendiente
Lee: `src/15-play.js`, `comun/40` y `41`, `karts/54-fisica.js` (primera mitad), `karts/90-arranque.js` y los estilos de `karts/index.html`.
1. Página y arranque: a pie con el código del paseo. `src/15-play.js` espera los ids gl, stick, knob, bSalto, bAccion y bTiempo, y
   dos objetos mínimos: `Game` {on, action, timeJump, callHorse, fall, landed} y `UI` {modal, dl, key, open, pad, hint, toast}.
2. `libre/50-coches.js`: seis vehículos con `Taller` a tamaño real (utilitario, furgoneta de reparto, todoterreno, moto, taxi y
   coche de los municipales) y, para el siglo XV, carro y caballo (`HORSE` ya existe).
3. `libre/51-conducir.js`: la parte de giro y velocidad de `pasoKart`, pero sin trazado: muros con `pushOut` en dos círculos
   (morro y cola), altura con `groundY` y cámara con `camRay`. No se puede caer al Tajo: `sdAt`.
4. Subir y bajar con el botón de acción, a menos de 2,5 m. Coches aparcados con llave por la ciudad.
5. `libre/52-trafico.js`: de 10 a 14 coches cerca de quien juega, por los tramos de `grafo(1)` donde `hueco` dé 4,5 m o más; frenan
   ante coches y personas. La gente (`updateNPC`) se aparta de un salto.

Hecho cuando: una prueba automática conduce diez minutos por la ciudad sin quedarse atascada ni caerse, sube y baja de los seis
vehículos y cambia de siglo conduciendo. Se publica ya en /ronda-libre, sin casilla en Proyectos todavía.

### RL2 · Encargos y dinero — pendiente
Mapa y estela al destino (`camino`), diez encargos (reparto de pan y churros, viajes en taxi, carreras contra el reloj, fotos,
recados entre siglos), monedas, garaje con pinturas (`PINT`) y partida guardada. Hecho cuando: se completan los diez en una prueba
automática. Se pone la casilla en Proyectos.

### RL3 · Municipales, radio y noche — pendiente
Aviso de una a tres estrellas por correr, chocar o meterse en zona peatonal; los municipales te siguen por las calles (`camino`) y,
si te alcanzan, multa. Se les despista escondiéndose, repintando el coche o cambiando de siglo. Radio con tres emisoras (`MUS`), día y
noche (`setHour`) y faros. Hecho cuando: una persecución completa sale bien por los tres finales.

### RL4 · Salas — pendiente
Hasta ocho en la misma ciudad con `SALA`: verse a pie y en coche, subir de pasajero, saludar, pillapilla y carrera improvisada.
Modelo: `karts/62-red.js`. Hecho cuando: pasa una prueba como `salas_karts.py`.

## Otros bloques, cuando los pida
- **RK1 · Repaso de los karts** con lo que cuente tras probar en el móvil: fluidez (`QL`), dificultad (`RITMOS`, `goma`), mandos y salas.
- **RK2 · Valdecañas, circuito invitado**: traer de `joacoarbona/valdecanas` el trazado (`karts:` en `src/world_valdecanas.js`) y un
  terreno reducido de `game/data`. Es el más pesado: pide un segundo mundo.
- **RS1 · Superhéroes sobre el Tajo**: Stick (Constanza), Sol (Casilda) y Turbo (Joaquín), con sus poderes del juego de la isla
  (`src/g3s*.js` de valdecanas); volar bajo el puente y misiones distintas en cada siglo. Base: `stepGlide` en 15.
- **RP1 · Puertas abiertas**: interiores visitables. Hoy, el Parador y su terraza, la sala del Puente Nuevo y la Casa del Rey Moro;
  en el siglo XV, la alcazaba, la Casa del Gigante y el palacio de Abomelic.
