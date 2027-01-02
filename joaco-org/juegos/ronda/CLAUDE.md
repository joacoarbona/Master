# Juegos de Ronda: notas para Claude

Léelo entero antes de tocar nada. Al cerrar un bloque se corrige lo que haya cambiado y se marca como hecho; **no se añade un
diario** y no pasa de 12 KB. El repo es público: aquí y en los juegos, solo los nombres de
pila de los personajes, y de ninguna casa se dice de quién es.

## Cómo se trabaja
- Mensajes cortos en español. Un bloque por conversación, por su código (RL1, RL2…). Si el alcance está claro, se hace sin
  preguntar. Gasta poco: lee solo los ficheros que pide el bloque.
- **No leas** `src/00-data.js` (1,2 MB), `vendor/three.iife.js` ni `public/ronda*/index.html` (2,3 MB, generados).
- Las líneas son muy largas: usa `cut -c1-400` o busca con `grep -o`.

## Estado a 2 de enero de 2027
| Juego | Dónde | Cómo está |
|---|---|---|
| Ronda, dos tiempos (paseo y misiones) | joaco.org/ronda | Publicado, con nueve casas que se visitan (RP1 a RP3) |
| Gran Premio de Ronda (karts con salas y voz) | joaco.org/ronda-karts | Publicado, con girar inclinando y pantalla partida (RK3). Falta probarlo en móviles de verdad y con dos en una sala |
| Ronda a tu aire (mundo abierto) | joaco.org/ronda-libre | Publicado: RL1 a RL4, superhéroes (RS1, RS2), casas y voz en las salas. Falta lo mismo |

## Dónde está cada cosa (juegos/ronda/)
- `src/`: la ciudad y el paseo. Útiles aquí: 02 terreno (`hAt` altura, `sdAt` distancia al borde del Tajo, PATHS, DECKS),
  05 choques (`groundY`, `pushOut`, `insideSolid`, `camRay`), 14 gente (`makeCrowd`, `put`, `buildNPC`, `updateNPC`, caballos),
  15 a pie (`initInput`, `readInput`, `stepPlayer`, `CAM`, `drawPlayer`, `AVS`), 16 sonido (`AU`), 80 motor (`mundo`, `QL`,
  `POST`, `eraNow`), 81 dibujo (`muneco` retratos, `drawPlan` plano). 22 a 25, las casas por dentro (`CASAS`, clase `Casa`, `LUMBRE`
  fuegos; 23 hoy, 24 siglo XV, 25 bodegas); los karts no las llevan. 26, el callejón y la casa de la piscina. 27, la edición
  (`NUEVA`: botón «Buscar actualizaciones» de los tres juegos).
- `comun/`: lo que comparten los juegos de coches. 40 calles (`grafo`, `camino`, `hueco`), 41 taller (`Taller` para modelar,
  ruedas `RGEO`, `matKart`, pilotos `PIL`, pinturas `PINT`), 42 chispas (`CHI`), 43 música (`MUS`), 44 cambio de siglo (`SIGLO`).
- `sala/30-sala.js`: salas con código. `SALA.crea()`, `.entra(cod)`, `.sale()`, `.di({t:'tipo',…})`, `.en.tipo=(persona,msj)=>…`,
  `.cambia(ficha)`, `.mando()`, `.G` (los demás), `.enlace()`. `SALA.juego` separa los canales; `SALA.prisa=1` durante la partida.
  `di` escribe `i`, `q`, `v` y `h` en cada mensaje: con `t`, son nombres que no puedes usar tú.
- `sala/31-habla.js`: `HABLA`, micrófono (empieza apagado; tecla B) y altavoz. La voz va directa (WebRTC) o, si a los siete segundos
  la red no deja, en trozos por la sala. Cada juego pone `#bMic`, `#hablan`, `HABLA.botones()` y `SALA.en.voz`.
- `karts/`: el Gran Premio. 54 física, 57 carrera (`CAR.yo`, `CAR.mios`), 59 cámara, 60 mandos y ajustes, 61 sonido, 62 red, 64
  pantallas, 65 inclinar (`INC`), 66 pantalla partida (`PAR`, `BOSQUE`), 90 arranque y bucle, `index.html` estilos.
- `libre/`: el mundo abierto. 50 vehículos (`VEH` hoy, `ANT` siglo XV, `MOD` modelos, `pintaCoche`, `sienta`), 51 conducir
  (`COC` lo que se puede coger, `YO` lo que llevas, `conduce`, `sube`, `baja`, `viaja`, `calle`, `aparcado`, `grua`), 52 tráfico y
  gente (`red(e)` calles medidas, `TRA`, `NPC.lado/antes/luego`), 53 sonido (`RUI`), 54 pantallas (`AJ` ajustes y partida, `UI`,
  `PLANO`), 55 familia (`GENTE`: Juan, Pilar, Bea y Carlitos), 56 animales (`BIC`, `TABU`), 57 guía (`ICO` iconos, `DEST` destino y camino,
  `ESTELA`, `DIANA`, `SEN`, `ARCO`), 58 encargos (`ENCARGOS` los datos, `ENC` el motor, `FOTO`), 59 monedas y taller (`MON`,
  `PINTURAS`, `TALLER`), 60 plano grande y álbum (`MAPA`), 61 noche y radio (`DIA` la hora, `FARO`, `EMI` emisoras, `RAD`), 62
  municipales (`MUN`), 63 amigos (`AMI`: lo que se manda y se recibe, pasajeros, saludos), 64 juntos (`JUE` pillapilla y
  carrera, y la pantalla de la sala), 65 puertas (`PUERTAS`, monedas de las casas), 66 héroes (`HEROES`, `TRAJES`, `HER` traje, vuelo
  y poderes, `MONTA`, `RISCO` la roca que se ve, `CINTA` estela, `TIRO`, `HIELO`, `BLANCOS`), 67 hazañas (`HAZANAS` los datos, `HAZ` el motor, `PZ` las
  piezas que se ven), 90 arranque (`Game`, `AVI` avisos, `mundoPaso`, `pintaCalle`).
  `YO` es lo que conduces; `enQue()`, el vehículo en el que vas, sea tuyo o de un amigo.
  Todo lo que rueda está en las listas de `RUEDAN`.
- `montar.mjs`: une todo en un fichero por juego y le pone su edición, que deja también en `edicion.json`: se suben juntos. `npm run
  ronda` monta los tres.

## Reglas que no se ven a simple vista
- Todo acaba en **un solo script**: ningún nombre de primer nivel puede repetirse entre src, sala, comun y la carpeta del juego.
- Unidades: metros. Plano (X,Y) → mundo x = X − 590, z = Y − 1012; y es la altura. Rumbo `ya`: adelante es (sen ya, cos ya) y
  aumenta hacia la izquierda.
- Épocas: 1 hoy, 2 siglo XV, 0 las dos. `eraNow(e)` la deja puesta; `SIGLO.cruza` hace la onda.
- Personaje nuevo: ficha en `GENTE` (`haz` lo modela y `cara` lo dibuja) y sitio en `AVS`; si es de un solo juego, en su carpeta.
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
- Nada de marcas ni personajes ajenos en nombres, textos o dibujos. La bodega de 25 la pidió por su nombre.

## Probar (en juegos/ronda/pruebas, con `CHROME=/usr/bin/google-chrome` y después de montar)
- `karts.py rivales | copa | vista CIRCUITO n | cenital X Y ANCHO ÉPOCA`: simulación, campeonato entero y fotos. La cenital sale
  con cuadrícula del plano; con `JUEGO=ronda-libre`, en el juego nuevo.
- `partida.py [trozos | mandos | carrera | epocas | inclina]`: la pantalla partida en seis tamaños, con dedos, teclas y mandos, y el
  giro inclinando (99 de 99).
- Sobre `salas.py`, tres personas con un servidor de mentira: `salas_karts.py` (24 de 24), `salas_libre.py` (40 de 40; mira también que
  ningún botón tape a otro) y `salas_voz.py libre | karts`, con micrófono (27 de 27 y 29 de 29). `edicion.py`, el botón de
  actualizar (22 de 22).
- `a_pie.py` (41 de 41 hoy, 29 de 29 en el siglo XV): pásala si tocas `src/`. `casas.py [casa]`: entra andando y mira o toca todo (17 de
  17; con `JUEGO=ronda`, en el paseo).
- `heroes.py [vuelo | hazanas id,id | azar]`: los cinco trajes, vuelos al azar, poderes, las seis hazañas y dos mil teclas (52 de 52).
- `libre.py encargos [id,id] | conduce | tajo | persecucion | pantallas | foto X Y RUMBO ÉPOCA TIPO`: los diez encargos (13 de 13);
  subir, bajar y conducir (11 de 11); el borde del Tajo (4 de 4); los municipales (7 de 7); paneles en 22 pantallas (23 de 23); foto.
- El navegador de la nube no tiene WebGL2: allí solo se ve que la página responde.

## Publicar
1. `npm run ronda` y `npm run build` en joaco-org. 2. Rama desde origin/main, PR por la API y squash. 3. Esperar el
`success` de Vercel en `commits/SHA/status` y abrir www.joaco.org/… 4. Juego nuevo: carpeta en `public/` con iconos, og.jpg y
manifest (copia los de ronda-karts), casilla en `src/ProjectsMenu.tsx` y sección en README.md.

## Mundo abierto: decisiones ya tomadas
Pidió «otra versión tipo GTA». Se hace **para niños**: sin armas, sin golpes a personas y sin robos. Viajeros: Constanza, Casilda y
Joaquín, como en el paseo, y solo aquí Carlitos y Juan (el abuelo), Pilar (la abuela) y Bea (la mamá); estos tres, con Tabú, un Jack
Russell. Lo propio es el **astrolabio**: cambiar de siglo para escapar o atajar. Aspecto: señales de carretera.

### RL1 · Conducir por Ronda — hecho
Seis vehículos, tráfico en las dos épocas y gente que salta. Un vehículo es un solo objeto con dos caras: en el siglo XV la moto es
caballo (modo `ride` del paseo) y los demás, carro o carreta (`conduce`).

### RL2 · Encargos y dinero — hecho
Diez encargos, de alguien de la familia que no seas tú o de un vecino, que presta el vehículo. Uno nuevo es una entrada en
`ENCARGOS`: los pasos son `va`, `sube`, `deja`, `cabra`, `foto` y `arcos`. El camino (`DEST`) va por calles donde cabe lo que
llevas; volando, una flecha.

### RL3 · Municipales, radio y noche — hecho
Las faltas (`MUN.falta`) suman hasta tres estrellas, y cada una es un coche más. Se les despista sin que te vean, con otro color o en
el siglo XV; si te paras, diez monedas por estrella. Con un encargo o con traje no hay faltas. El día dura diez minutos y la noche, cinco.

### RL4 · Salas — hecho
Hasta ocho. Cada cual manda su sitio, su vehículo y los municipales que le siguen. De pasajero (`PL.mode==='copi'`) vas donde vaya quien
conduce. No hay chat. Pillapilla de tres minutos y carrera, con el mismo vehículo para todos; el final lo da quien manda en la sala.

### RS1 y RS2 · Superhéroes sobre el Tajo — hecho
Stick (Constanza), Aqua y Sol (Casilda), Turbo (Joaquín) y Escarcha (Carlitos); los mayores no llevan traje. A pie, V o la capa, que
pasa de un traje al siguiente; mantener el salto vuela (`PL.mode==='glide'` con `HER.on`; 66 cambia `stepGlide`). Dos poderes cada
uno, que no hacen daño. El traje se quita al subir a un vehículo, en un encargo y en los juegos de la sala. Dentro de las casas
no se vuela. Las paredes del Tajo sobresalen del terreno: `RISCO` choca con lo que se ve.
Hazañas: tres de hoy y tres del siglo XV. El vuelo ayuda con la altura y el rumbo
(`HER.asis`). `oro` y `pla` son lo que tarda el robot por 1,45 y por 2,1; Aqua se mide como Sol y Escarcha como Stick (`como`).

### RP1 · Puertas abiertas — hecho
Tres de hoy y tres del siglo XV, en el paseo y en el mundo abierto, donde cada una vale 25 monedas. Una casa nueva es una función: `new Casa(...)`, sus
`pieza` (lo que se mueve) y sus `cosa` (chispas doradas). Por dentro solo se dibuja de cerca.

### RP2 · Bodegas Pérez-Urruti — hecho
El despacho, en la calle María Cabrera, y la bodega, en el borde norte. Al llegar se cuenta su historia (`llega` de la casa). Los datos
salen de fuentes publicadas (README): no inventes otros. En el juego no se bebe.

### RP3 · La casa de la piscina y el callejón — hecho
La casa blanca de la plaza de María Auxiliadora, con la piscina azul en la azotea (`PCI`), y el callejón de al lado. Se visitan el
zaguán y la azotea (`azotea` en 26), donde se puede volar. `sitioPlaza` da el rótulo del sitio.

### RK3 · Karts: inclinar y pantalla partida — hecho
`INC` mide cuánto se ladea la pantalla respecto al horizonte (iPhone e iPad piden permiso cada vez que se abre el juego). `PAR` lleva una
vista por jugador: kart, trozo, cámara, siglo y mando (`v.src`: `dedo`, `wasd`, `flechas`, `m0`…). Dos usos: modo `juntos`, de dos a
cuatro en el mismo aparato, y en una sala de dos a cuatro (`AJ.todos`), la tuya grande y las demás al lado. `QL.vis` da el tamaño de la
vista; `POST.vista` la dibuja aparte y `POST.junta` las copia. Cada vista es una ciudad más que dibujar: con tres o cuatro se quitan
sombras, gente y rocas (2,1 a 2,6 M de triángulos).

## Otros bloques, cuando los pida
- **RK1 · Repaso de los karts** con lo que cuente tras probarlos: fluidez (`QL`), dificultad (`RITMOS`, `goma`), mandos y salas.
- **RK2 · Valdecañas, circuito invitado**: traer de `joacoarbona/valdecanas` el trazado (`karts:` en `src/world_valdecanas.js`) y un
  terreno reducido de `game/data`. Pide un segundo mundo.
