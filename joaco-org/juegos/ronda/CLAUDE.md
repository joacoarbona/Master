# Juegos de Ronda: notas para Claude

Léelo entero antes de tocar nada: es corto a propósito. Al cerrar un bloque se corrige lo que haya cambiado y se marca el
bloque como hecho; **no se añade un diario** y no pasa de 12 KB. El repo es público: aquí y en los juegos, solo los nombres de
pila de los personajes.

## Cómo se trabaja
- Mensajes cortos en español. Un bloque por conversación, por su código (RL1, RL2…). Si el alcance está claro aquí, se hace sin
  preguntar. Hay que gastar poco: lee solo los ficheros que pide el bloque.
- **No leas** `src/00-data.js` (1,2 MB), `vendor/three.iife.js` ni `public/ronda*/index.html` (2,3 MB, generados).
- Las líneas del código son muy largas: usa `cut -c1-400` o busca con `grep -o`.

## Estado a 1 de enero de 2027
| Juego | Dónde | Cómo está |
|---|---|---|
| Ronda, dos tiempos (paseo y misiones) | joaco.org/ronda | Publicado, con seis casas por dentro (RP1) |
| Gran Premio de Ronda (karts con salas y voz) | joaco.org/ronda-karts | Publicado. Falta probarlo en móviles de verdad y con dos a la vez en una sala |
| Ronda a tu aire (mundo abierto) | joaco.org/ronda-libre | Publicado: RL1 a RL4, superhéroes (RS1), casas (RP1) y voz en las salas. Falta lo mismo que en los karts |

## Dónde está cada cosa (juegos/ronda/)
- `src/`: la ciudad y el paseo. Útiles aquí: 02 terreno (`hAt` altura, `sdAt` distancia al borde del Tajo, PATHS, DECKS),
  05 choques (`groundY`, `pushOut`, `insideSolid`, `camRay`), 14 gente (`makeCrowd`, `put`, `buildNPC`, `updateNPC`, caballos),
  15 a pie (`initInput`, `readInput`, `stepPlayer`, `CAM`, `drawPlayer`, `AVS`), 16 sonido (`AU`), 80 motor (`mundo`, `QL`,
  `POST`, `eraNow`), 81 dibujo (`muneco` retratos, `drawPlan` plano). 22 a 24, las casas por dentro (`CASAS`, clase `Casa`, `LUMBRE`
  fuegos; 23 hoy, 24 siglo XV); los karts no las llevan.
- `comun/`: lo que comparten los juegos de coches. 40 calles (`grafo`, `camino`, `hueco`), 41 taller (`Taller` para modelar,
  ruedas `RGEO`, `matKart`, pilotos `PIL`, pinturas `PINT`), 42 chispas (`CHI`), 43 música (`MUS`), 44 cambio de siglo (`SIGLO`).
- `sala/30-sala.js`: salas con código. `SALA.crea()`, `.entra(cod)`, `.sale()`, `.di({t:'tipo',…})`, `.en.tipo=(persona,msj)=>…`,
  `.cambia(ficha)`, `.mando()`, `.G` (los demás), `.enlace()`. `SALA.juego` separa los canales; `SALA.prisa=1` durante la partida.
  `di` escribe `i`, `q`, `v` y `h` en cada mensaje: con `t`, son nombres que no puedes usar tú.
- `sala/31-habla.js`: `HABLA`, micrófono (empieza apagado; tecla B) y altavoz. La voz va directa (WebRTC) o, si a los siete segundos
  la red no deja, en trozos por la sala. Cada juego pone `#bMic`, `#hablan`, `HABLA.botones()` y `SALA.en.voz`.
- `karts/`: el Gran Premio, buen modelo para copiar: 54 física, 59 cámara, 60 mandos y ajustes, 61 sonido, 62 red
  (envío diez veces por segundo e interpolación), 64 pantallas, 90 arranque y bucle, `index.html` estilos.
- `libre/`: el mundo abierto. 50 vehículos (`VEH` hoy, `ANT` siglo XV, `MOD` modelos, `pintaCoche`, `sienta`), 51 conducir
  (`COC` lo que se puede coger, `YO` lo que llevas, `conduce`, `sube`, `baja`, `viaja`, `calle`, `aparcado`, `grua`), 52 tráfico y
  gente (`red(e)` calles medidas, `TRA`, `NPC.lado/antes/luego`), 53 sonido (`RUI`), 54 pantallas (`AJ` ajustes y partida, `UI`,
  `PLANO`), 55 familia (`GENTE`: Juan, Pilar y Bea), 56 animales (`BIC`, `TABU`), 57 guía (`ICO` iconos, `DEST` destino y camino,
  `ESTELA`, `DIANA`, `SEN`, `ARCO`), 58 encargos (`ENCARGOS` los datos, `ENC` el motor, `FOTO`), 59 monedas y taller (`MON`,
  `PINTURAS`, `TALLER`), 60 plano grande y álbum (`MAPA`), 61 noche y radio (`DIA` la hora, `FARO`, `EMI` emisoras, `RAD`), 62
  municipales (`MUN`), 63 amigos (`AMI`: lo que se manda y se recibe, pasajeros, saludos), 64 juntos (`JUE` pillapilla y
  carrera, y la pantalla de la sala), 65 puertas (`PUERTAS`, monedas de las casas), 66 héroes (`HEROES`, `HER` traje, vuelo y
  poderes, `RISCO` la roca que se ve, `CINTA` estela, `TIRO`, `BLANCOS`), 67 hazañas (`HAZANAS` los datos, `HAZ` el motor, `PZ` las
  piezas que se ven), 90 arranque (`Game`, `AVI` avisos, `mundoPaso`, `pintaCalle`).
  `YO` es lo que conduces; `enQue()`, el vehículo en el que vas, sea tuyo o de un amigo.
  Todo lo que rueda está en las listas de `RUEDAN`. Usa también los lugares de `src/17-data.js`.
- `montar.mjs`: une todo en un fichero por juego. `npm run ronda` monta los tres.

## Reglas que no se ven a simple vista
- Todo acaba en **un solo script**: ningún nombre de primer nivel puede repetirse entre src, sala, comun y la carpeta del juego.
- Unidades: metros. Plano (X,Y) → mundo x = X − 590, z = Y − 1012; y es la altura. Rumbo `ya`: adelante es (sen ya, cos ya) y
  aumenta hacia la izquierda.
- Épocas: 1 hoy, 2 siglo XV, 0 las dos. `eraNow(e)` la deja puesta; `SIGLO.cruza` hace la onda.
- Personaje nuevo: ficha en `GENTE` (14 la lee; `haz` lo modela y `cara` lo dibuja) y sitio en `AVS`. Si es solo de un juego, en la
  carpeta de ese juego.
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
  con cuadrícula del plano y sirve para situar cosas; con `JUEGO=ronda-libre`, en el juego nuevo.
- Sobre `salas.py`, tres personas con un servidor de mentira: `salas_karts.py` (19 de 19), `salas_libre.py` (38 de 38; mira también que
  ningún botón tape a otro) y `salas_voz.py libre | karts`, con micrófono (27 de 27 y 29 de 29).
- `a_pie.py` (41 de 41 hoy, 29 de 29 en el siglo XV): pásala si tocas `src/`. `casas.py [casa]`: entra andando y mira o toca todo (12 de
  12; con `JUEGO=ronda`, en el paseo).
- `heroes.py [vuelo | hazanas id,id | azar]`: un robot se pone cada traje, vuela quince minutos al azar sin meterse en nada, usa los
  poderes, hace las seis hazañas con los tres y aprieta dos mil teclas al azar (34 de 34).
- `libre.py encargos [id,id] | conduce | tajo | persecucion | pantallas | foto X Y RUMBO ÉPOCA TIPO`: un robot hace los diez encargos
  (13 de 13); sube y baja de todo, arranca cuesta arriba, conduce diez minutos y cambia de siglo en marcha (11 de 11); se lanza contra
  el borde del Tajo desde todos los puntos (4 de 4); huye de los municipales y se deja coger (7 de 7); mira que ningún panel quede
  cortado en 22 tamaños de pantalla (23 de 23); foto del juego en un sitio.
- El navegador de la nube no tiene WebGL2: allí solo se ve que la página responde.

## Publicar
1. `npm run ronda` y `npm run build` en joaco-org. 2. Rama desde origin/main, PR por la API y squash. 3. Esperar el
`success` de Vercel en `commits/SHA/status` y abrir www.joaco.org/… 4. Juego nuevo: carpeta en `public/` con iconos, og.jpg y
manifest (copia los de ronda-karts), casilla en `src/ProjectsMenu.tsx` y sección en README.md.

## Mundo abierto: decisiones ya tomadas
Pidió «otra versión tipo GTA». Se hace **para niños**: sin armas, sin golpes a personas y sin robos. Los coches se abollan en broma y
los que se pueden conducir llevan la llave puesta. Carpeta `libre/`, ajustes en localStorage `ronda-libre`. Viajeros: Constanza,
Casilda y Joaquín, como en el paseo, y solo aquí Juan (el abuelo), Pilar (la abuela) y Bea (la mamá), que llevan siempre a Tabú, un
Jack Russell. La gracia propia es el **astrolabio**: cambiar de siglo sirve para escapar o atajar. Aspecto propio, distinto del rojo de lunares de los karts: señales de carretera (azul, blanco y amarillo) con las mismas letras.

### RL1 · Conducir por Ronda — hecho
Seis vehículos con la llave encima, carro, carreta y caballo en el siglo XV, tráfico en las dos épocas y gente que salta. Un
vehículo es un solo objeto con dos caras: la moto es caballo y los demás, carro o carreta. A caballo se usa el modo `ride` del
paseo; lo demás, `conduce`. En las calles estrechas el tráfico va en un solo sentido y, si vienes de frente, se arrima y recula.

### RL2 · Encargos y dinero — hecho
Diez encargos. Los pide alguien de la familia que no seas tú, o un vecino, y presta el vehículo. Para añadir uno basta con una
entrada en `ENCARGOS`: los pasos son `va`, `sube`, `deja`, `cabra`, `foto` y `arcos`. El camino (`DEST`) va por calles donde cabe lo
que llevas y, si no llega, acaba a pie; volando no hay camino, sino una flecha. Las fotos se hacen a pie. Con las monedas se compran
pinturas en el taller; la dorada es de quien hace los diez.

### RL3 · Municipales, radio y noche — hecho
Las faltas (`MUN.falta`) suman: asustar a la gente, chocar, los jardines y correr delante de ellos. Cada unidad es una estrella y un
coche más, hasta tres. Se les despista sin que te vean, saliendo del taller con otro color o en el siglo XV; si te paras a su lado,
diez monedas por estrella. Con un encargo o con traje no hay faltas, y en Ajustes se quitan. El día dura unos diez minutos y la
noche, cinco; la hora se puede fijar.

### RL4 · Salas — hecho
Hasta ocho. Cada cual manda su sitio, su vehículo y los municipales que le siguen; el tráfico, la gente, los encargos y las hazañas
son de cada uno. De pasajero (`PL.mode==='copi'`) vas donde vaya quien conduce. Hay voz y saludos fijos, no chat. Pillapilla de
tres minutos: comprueba el alcance quien la lleva. Carrera: el mismo vehículo para todos. El final lo da quien manda en la sala.

### RS1 · Superhéroes sobre el Tajo — hecho
Stick (Constanza), Sol (Casilda) y Turbo (Joaquín), solo ellos; los mayores no llevan traje. A pie, V o la capa; mantener el salto
vuela (`PL.mode==='glide'` con `HER.on`; 66 cambia `stepGlide`). Poderes: pastilla y baile; canasta y delfín; caída de cohete y súper
coche. No hacen daño: la gente salta o baila. El traje se quita al subir a un
vehículo, al coger un encargo y en los juegos de la sala. Dentro de las casas no se vuela. Las paredes del Tajo sobresalen del
terreno: `RISCO` choca con lo que se ve, y los arcos de los puentes llevan riñones (`rinones`) y cauce abierto por debajo.
Hazañas: hoy, aros por debajo de los tres puentes, gatos en los tejados y globos; en el siglo XV, almenaras, agua para la medina y
carrera con el halcón. Se empiezan en la pausa, en el plano o en su peana. En ellas el vuelo ayuda solo con la altura y el rumbo
(`HER.asis`). `oro` y `pla`, los segundos de cada héroe, son lo que tarda el robot por 1,45 y por 2,1; con seis oros, estela dorada.

### RP1 · Puertas abiertas — hecho
Hoy, el Parador y su terraza, la sala del Puente Nuevo y la Casa del Rey Moro; en el siglo XV, la torre de la alcazaba, la Casa del
Gigante y el palacio de Abomelic. Están en el paseo y en el mundo abierto, donde cada una vale 25 monedas. Una casa nueva es una función
en 23 o 24: `new Casa(...)`, sus `pieza` (suelos y techos) y sus `cosa` (chispas doradas). Por dentro solo se dibuja de cerca.

## Otros bloques, cuando los pida
- **RK1 · Repaso de los karts** con lo que cuente tras probar en el móvil: fluidez (`QL`), dificultad (`RITMOS`, `goma`), mandos y salas.
- **RK2 · Valdecañas, circuito invitado**: traer de `joacoarbona/valdecanas` el trazado (`karts:` en `src/world_valdecanas.js`) y un
  terreno reducido de `game/data`. Es el más pesado: pide un segundo mundo.
