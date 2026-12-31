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
| Ronda a tu aire (mundo abierto) | joaco.org/ronda-libre | RL1 a RL4 publicados: se conduce, hay diez encargos, municipales, radio, noche y salas. Falta probarlo en un móvil de verdad y con dos dispositivos en la misma sala |

## Dónde está cada cosa (juegos/ronda/)
- `src/`: la ciudad y el paseo. Útiles aquí: 02 terreno (`hAt` altura, `sdAt` distancia al borde del Tajo, PATHS, DECKS),
  05 choques (`groundY`, `pushOut`, `insideSolid`, `camRay`), 14 gente (`makeCrowd`, `put`, `buildNPC`, `updateNPC`, caballos),
  15 a pie (`initInput`, `readInput`, `stepPlayer`, `CAM`, `drawPlayer`, `AVS`), 16 sonido (`AU`), 80 motor (`mundo`, `QL`,
  `POST`, `eraNow`), 81 dibujo (`muneco` retratos, `drawPlan` plano).
- `comun/`: lo que comparten los juegos de coches. 40 calles (`grafo`, `camino`, `hueco`), 41 taller (`Taller` para modelar,
  ruedas `RGEO`, `matKart`, pilotos `PIL`, pinturas `PINT`), 42 chispas (`CHI`), 43 música (`MUS`), 44 cambio de siglo (`SIGLO`).
- `sala/30-sala.js`: salas con código. `SALA.crea()`, `.entra(cod)`, `.sale()`, `.di({t:'tipo',…})`, `.en.tipo=(persona,msj)=>…`,
  `.cambia(ficha)`, `.mando()`, `.G` (los demás), `.enlace()`. `SALA.juego` separa los canales; `SALA.prisa=1` durante la partida.
  `di` escribe `i`, `q`, `v` y `h` en cada mensaje: con `t`, son nombres que no puedes usar tú.
- `karts/`: el Gran Premio, buen modelo para copiar: 54 física, 59 cámara, 60 mandos y ajustes, 61 sonido, 62 red
  (envío diez veces por segundo e interpolación), 64 pantallas, 90 arranque y bucle, `index.html` estilos.
- `libre/`: el mundo abierto. 50 vehículos (`VEH` hoy, `ANT` siglo XV, `MOD` modelos, `pintaCoche`, `sienta`), 51 conducir
  (`COC` lo que se puede coger, `YO` lo que llevas, `conduce`, `sube`, `baja`, `viaja`, `calle`, `aparcado`, `grua`), 52 tráfico y
  gente (`red(e)` calles medidas, `TRA`, `NPC.lado/antes/luego`), 53 sonido (`RUI`), 54 pantallas (`AJ` ajustes y partida, `UI`,
  `PLANO`), 55 familia (`GENTE`: Juan, Pilar y Bea), 56 animales (`BIC`, `TABU`), 57 guía (`ICO` iconos, `DEST` destino y camino,
  `ESTELA`, `DIANA`, `SEN`, `ARCO`), 58 encargos (`ENCARGOS` los datos, `ENC` el motor, `FOTO`), 59 monedas y taller (`MON`,
  `PINTURAS`, `TALLER`), 60 plano grande y álbum (`MAPA`), 61 noche y radio (`DIA` la hora, `FARO`, `EMI` emisoras, `RAD`), 62
  municipales (`MUN`), 63 amigos (`AMI`: lo que se manda y se recibe, pasajeros, saludos), 64 juntos (`JUE` pillapilla y
  carrera, y la pantalla de la sala), 90 arranque (`Game`, `AVI` avisos, `mundoPaso`, `pintaCalle`).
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
  con cuadrícula del plano y sirve para situar cosas; con `JUEGO=ronda-libre` funciona en el juego nuevo.
- `salas_karts.py` y `salas_libre.py`: tres personas en una sala con un servidor de mentira (19 de 19 y 34 de 34). `salas.py` es la
  base de las dos.
- `a_pie.py` (41 de 41 hoy, 29 de 29 en el siglo XV): pásala si tocas `src/`.
- `libre.py encargos [id,id] | conduce | tajo | persecucion | pantallas | foto X Y RUMBO ÉPOCA TIPO`: un robot hace los diez encargos con los
  mandos y comprueba la partida guardada (13 de 13); sube y baja de todo, conduce diez minutos y cambia de siglo en marcha (10 de
  10); se lanza contra el borde del Tajo desde todos los puntos (4 de 4); huye de los municipales y se deja coger (7 de 7); mira
  que ningún panel quede cortado en 22 tamaños de pantalla (18 de 18); foto del juego en un sitio.
- El navegador de la nube no tiene WebGL2: allí solo se comprueba que la página responde.

## Publicar
1. `npm run ronda` y `npm run build` en joaco-org. 2. Rama desde origin/main, PR por la API y squash. 3. Esperar el
`success` de Vercel en `commits/SHA/status` y abrir www.joaco.org/… 4. Juego nuevo: carpeta en `public/` con iconos, og.jpg y
manifest (copia los de ronda-karts), casilla en `src/ProjectsMenu.tsx` y sección en README.md.

## Mundo abierto: decisiones ya tomadas
Pidió «otra versión tipo GTA». Se hace **para niños**: sin armas, sin golpes a personas y sin robos. La gente salta a un lado, los
coches se abollan en broma y los que se pueden conducir llevan la llave puesta («te lo presto»). Título «Ronda a tu aire», carpeta
`libre/`, ajustes en localStorage `ronda-libre`. Viajeros: Constanza, Casilda y Joaquín, como en el paseo, y solo aquí Juan (el
abuelo), Pilar (la abuela) y Bea (la mamá), que llevan siempre a Tabú, un Jack Russell. La gracia propia es el **astrolabio**: en el siglo XV los coches pasan a ser caballos y carros, y cambiar de siglo sirve para escapar o atajar.
Aspecto propio, distinto del rojo de lunares de los karts: señales de carretera (azul, blanco y amarillo) con las mismas letras.

### RL1 · Conducir por Ronda — hecho
Seis vehículos con la llave encima (una fila en la salida y otros 28 sueltos), carro, carreta y caballo en el siglo XV, tráfico en
las dos épocas y gente que salta. Un vehículo es un solo objeto con dos caras: la moto es caballo y los demás, carro o carreta.
A caballo se usa el modo `ride` del paseo; lo demás, `conduce`. En las calles estrechas el tráfico es de sentido único y, si vienes
de frente, se arrima y recula. Por la Alameda y el Parador no circula nadie. Ya hay plano redondo; el grande y la estela, en RL2.

### RL2 · Encargos y dinero — hecho
Diez encargos con la gente en su sitio y una señal encima: pan, churros, taxi, boda, vuelta en moto, correo a caballo, postales,
antes y ahora, harina del siglo XV y cabras. Los pide alguien de la familia que no seas tú, o un vecino, y presta el vehículo. Para
añadir uno basta con una entrada en `ENCARGOS`: los pasos son `va`, `sube`, `deja`, `cabra`, `foto` y `arcos`. El camino (`DEST`)
va por calles donde cabe lo que llevas y, si no llega, acaba a pie; por el campo del siglo XV va en recto y rodea las casas. Las fotos se hacen a pie y con los ojos de quien juega. Con las
monedas se compran pinturas en el taller, un arco junto a la salida; la dorada es de quien hace los diez.

### RL3 · Municipales, radio y noche — hecho
Las faltas (`MUN.falta`) suman: asustar a la gente, chocar, los jardines y correr delante de ellos. Cada unidad es una estrella y un
coche más, hasta tres, que van por las calles hacia el último sitio donde te vieron. Se les despista sin que te vean unos segundos,
saliendo del taller con otro color o en el siglo XV; si te paras a su lado, diez monedas por estrella. Con un encargo en marcha no
hay faltas, y en Ajustes se quitan. Tres emisoras tocadas con osciladores, solo al volante y hoy. El día dura unos diez minutos y la
noche, cinco; la hora se puede fijar. Tu coche alumbra de verdad (`uFaro` en 04); los demás echan una mancha de luz.

### RL4 · Salas — hecho
Hasta ocho, con código o enlace. Cada cual manda su sitio, su vehículo y los municipales que le siguen; el tráfico, la gente y los
encargos son de cada uno. El vehículo de la calle que coge alguien desaparece para los demás hasta que lo deja. De pasajero
(`PL.mode==='copi'`) vas donde vaya quien conduce, también de siglo. Se saluda con cinco frases fijas: no hay chat. Pillapilla de
tres minutos: comprueba el alcance quien la lleva y gana quien menos rato la tenga. Carrera: el mismo vehículo para todos, a un sitio
a unos 600 m o al que marques en el plano. El final lo da quien manda en la sala; si no contesta, cada uno con sus cuentas.

## Otros bloques, cuando los pida
- **RK1 · Repaso de los karts** con lo que cuente tras probar en el móvil: fluidez (`QL`), dificultad (`RITMOS`, `goma`), mandos y salas.
- **RK2 · Valdecañas, circuito invitado**: traer de `joacoarbona/valdecanas` el trazado (`karts:` en `src/world_valdecanas.js`) y un
  terreno reducido de `game/data`. Es el más pesado: pide un segundo mundo.
- **RS1 · Superhéroes sobre el Tajo**: Stick (Constanza), Sol (Casilda) y Turbo (Joaquín), con sus poderes del juego de la isla
  (`src/g3s*.js` de valdecanas); volar bajo el puente y misiones distintas en cada siglo. Base: `stepGlide` en 15.
- **RP1 · Puertas abiertas**: interiores visitables. Hoy, el Parador y su terraza, la sala del Puente Nuevo y la Casa del Rey Moro;
  en el siglo XV, la alcazaba, la Casa del Gigante y el palacio de Abomelic.
