# Dino Studio: informe para empezar

Léelo completo antes de tocar algo. El detalle de uso, compilación y pruebas está en `README.md`.

## Qué es y para qué

Un programa de Windows, gratis y sin internet, para hacer series animadas en 2D y 2,5D. Nació para **«Huellas»**, una serie animada sobre dinosaurios chilenos para YouTube y redes sociales, con 5 capítulos al inicio, de 10 a 20 minutos cada uno.

La idea es que una sola persona, sin saber animar, arme una escena tocando y arrastrando, grabe las voces y saque el video terminado. Una niña o un niño debería entender la pantalla.

**No es un juego ni un editor de juegos.** Usa por dentro el motor del juego Mocha Dinos (personajes, lugares, árboles, efectos y sonidos), pero son dos proyectos separados:

| Proyecto | Repositorio |
| --- | --- |
| Creador de animaciones (este) | `fdoahch-glitch/Dino-studio` |
| Juego Mocha Dinos | `fdoahch-glitch/dino-crasher` |

Lo que se pida para animación nunca cambia el juego.

## Los protagonistas

Atacamatitán, Arackar, Stegouros, Gonkoken y Chilesaurio, con su cuerpo natural. Están en la carpeta **«Serie Huellas»**, la primera de la biblioteca. Su estilo de dibujo está **aprobado**: los personajes nuevos de la serie van igual. Hacen todos los gestos, movimientos y caras, y se ven de lado, 3/4, frente, espalda y desde arriba. `muestra-dinos.html` los muestra con todas sus poses.

Aparte siguen los cinco héroes del juego, de pie y con armadura, sin armadura o con polera.

## Qué hace hoy

- **Armar:** biblioteca por secciones, escenario, línea de tiempo, cámaras, clima, asistente de escenas.
- **Doblar voces:** teleprompter por personaje, tomas, efectos, voces de afuera, boca que sigue al audio o a la cámara web, subtítulos.
- **Exportar video:** hasta 4K, en 16:9, 9:16, 1:1 y 4:5, con tarjeta de video o procesador.
- **Personajes propios:** con partes del juego o con dibujos PNG por piezas.
- **Se actualiza solo** desde `descargas/`.

## Reglas de la persona dueña del proyecto

1. Responder en español, corto y simple. Suele escribir desde el celular.
2. **Conservar y ampliar, no rehacer.** No se quita nada de lo que ya funciona.
3. Mirar con ojos propios los cuadros (capturas con Playwright) antes de entregar una animación.
4. La cara del personaje siempre se ve. Caras amigables.
5. Las pantallas con texto para leer no avanzan solas.
6. Interfaz muy simple, por categorías, con las opciones a la vista.
7. Todo gratis y con licencias libres. El estilo plano se inspira en canales infantiles, sin copiar personajes de nadie.
8. Este repositorio es **público**: nunca subir llaves, datos personales ni los dibujos propios de la persona (el dino azul, sus imágenes de referencia).
9. Decir con claridad qué se probó y qué no.

## Cómo está hecho

HTML, Canvas 2D y JavaScript sin librerías ni paso de compilación. Todo cuelga de un objeto global `ED`, y el orden de carga está en `index.html`. En Windows corre con Electron y crea los videos con FFmpeg.

- `motor/`: copia exacta del motor del juego. **No se edita.** Si hay que cambiar algo, se reemplaza la función desde `estudio/`.
- `estudio/`: el programa. Cada archivo dice en su primera línea qué hace. Los principales:
  - `modelo.js` capítulos y escenas; todo cambio pasa por `ED.haz`, que permite deshacer.
  - `escena.js` dibuja la escena en el segundo `t`, sin guardar nada entre cuadros: el mismo segundo da siempre la misma imagen. De eso depende el video.
  - `naturales.js` los 5 dinos (WebGL2, malla que se gira a cualquier ángulo).
  - `vistas.js`, `plano.js`, `arriba.js`, `camara.js` ángulos de los héroes, estilo plano, toma desde arriba y cámaras.
  - `biblioteca.js`, `panel.js`, `linea.js` las tres zonas de la pantalla.
  - `doblaje.js`, `cara.js`, `audio.js`, `exportar.js` voces, cámara web, sonido y video.
- `pc/`: programa de Windows, FFmpeg e instalador.

## Publicar una versión

El programa instalado baja solo lo que haya en `descargas/` de la **rama principal** del repositorio. Por eso:

1. Correr las pruebas de `README.md` y el flujo «Prueba en Windows» de GitHub Actions. No publicar si algo falla.
2. Compilar con `VN=1.N` y correr `sh pc/version.sh …/DinoStudio-Actualizar.exe 1.N`, con un número mayor que el de `descargas/version.json`.
3. Subir el cambio a la rama principal. Si queda solo en otra rama, nadie recibe la versión.
4. Si cambia Electron o FFmpeg, subir `NUCLEO` en `pc/principal.js`: habrá que instalar de nuevo.

El instalador completo pesa unos 139 MB y no cabe en GitHub: se compila y se le entrega a la persona como archivo. MediaPipe se queda en 0.10.21, porque las versiones posteriores mandan estadísticas.

## Qué falta

- El **guión de «Huellas»** todavía no existe. No inventar capítulos: esperar a que la persona lo traiga.
- Sin probar: tarjetas NVIDIA, AMD e Intel reales, micrófono y cámara web reales, velocidad en 4K, y la actualización automática completa en Windows.
- Los héroes con armadura no tienen dibujo desde el aire: en esa toma se ven de lado. Los 5 dinos sí lo tienen.
- Solo Windows por ahora. Linux podría venir después.
