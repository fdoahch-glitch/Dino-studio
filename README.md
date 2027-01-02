# Dino Studio

Programa de Windows para hacer series animadas en 2D y 2,5D con los personajes, lugares y efectos de Mocha Dinos. Está pensado para «Huellas», la serie de los dinosaurios chilenos.

No es un editor del juego: toma el motor de Mocha Dinos completo y sin cambios (`motor/`) y le agrega un estudio de animación (`estudio/`).

## Qué hace

- **Armar.** Biblioteca por secciones: lugares, personajes, animales, naturaleza, cosas, efectos, cámara, textos, sonidos y dibujos propios. Se tocan o se arrastran al escenario. Al tocar un personaje aparecen sus movimientos, gestos, caras, entradas y salidas. Al tocar un árbol o una cosa aparecen qué hace, qué le pasa y cómo reacciona.
- **Vistas y ropa.** Los cinco héroes se ven de lado, en 3/4, de frente y de espalda, con todos sus gestos, y se giran en el segundo que se elija. Con armadura, sin armadura o con poleras de colores y dibujos.
- **Carpeta «Serie Huellas».** Los cinco dinosaurios chilenos de la serie, primera sección de la biblioteca.
- **Dinos chilenos.** Atacamatitán, Arackar, Stegouros, Gonkoken y Chilesaurio con su cuerpo natural. Hacen todos los gestos, movimientos y caras, y se ven desde cualquier ángulo, también desde arriba (`estudio/naturales.js`).
- **Desde arriba.** Tomas de dron fijas, que siguen o que bajan, con el suelo de cada lugar dibujado desde el aire (`estudio/arriba.js`).
- **Dos estilos de dibujo** para el capítulo completo: con contorno o plano (`estudio/plano.js`).
- **Línea de tiempo** por personaje, con cámara, efectos, diálogos y sonidos. Botones para centrar, poner a la misma altura, repartir y hacer que se miren.
- **Nueva escena.** Un asistente gratis y sin internet: 15 escenas listas o una descripción escrita («Arackar y Chilesaurus caminan por el bosque, hay un río»).
- **Doblar voces.** La escena corre con un teleprompter que marca la palabra y los segundos. Se graba frase por frase o todo un personaje de corrido, se recorta, se mueve, se elige entre tomas y se ponen efectos. También acepta voces de afuera. La boca sigue al audio y la cámara web, si se enciende, mueve la cara del personaje.
- **Personajes propios.** Con las partes del juego, o con dibujos PNG por piezas: el taller separa la lámina, pone cada pieza en su lugar y el personaje usa todos los movimientos. Sirven en todos los capítulos.
- **Exportar video** hasta 4K, a 24, 30 o 60 cuadros, en 16:9, 9:16, 1:1 y 4:5. H.264, H.265, AV1, ProRes y VP9, con NVIDIA, AMD, Intel, el codificador de Windows o el procesador. Prueba cada tarjeta y elige sola la que funciona.

## Dónde queda todo

- Capítulos y personajes: `Documentos\Dino Studio`. Cada capítulo es una carpeta con sus voces y dibujos.
- Videos: `Videos\Dino Studio`, o donde se elija.
- Ni la imagen de la cámara web ni las voces salen del computador. El programa solo usa internet para buscar una versión nueva.

## Carpetas

| Carpeta | Qué tiene |
| --- | --- |
| `motor/` | Copia exacta del motor de Mocha Dinos. No se edita a mano: se renueva con `herramientas/copia-motor.sh`. |
| `estudio/` | El estudio: escena, biblioteca, línea de tiempo, doblaje, creador, taller y exportar. |
| `estudio/cara-modelo/` | MediaPipe Face Landmarker 0.10.21, para la cámara web. |
| `pc/` | Programa de Windows (Electron), creación de videos (FFmpeg) e instalador (NSIS). |
| `descargas/` | Lo que baja el programa para actualizarse solo. |
| `tests/` | Pruebas. |

## Compilar

```sh
ELECTRON=electron-v45.8.2-win32-x64.zip FFMPEG=ffmpeg-8.1.2-essentials_build.zip sh pc/compila.sh DinoStudio-Instalar.exe
sh pc/version.sh DinoStudio-Actualizar.exe 1.N
```

El instalador completo no cabe en el repositorio (GitHub acepta archivos de hasta 100 MB). En `descargas/` va solo el actualizador.

## Probar

```sh
node tests/pantalla.js                                  # la pantalla, en Chromium
node tests/vistas.js                                    # vistas y ropa, en Chromium
node tests/dinos.js                                     # los 5 dinos chilenos y la toma desde arriba
xvfb-run -a node tests/programa.js ruta/electron        # el programa completo, creando videos
gh api -X POST repos/fdoahch-glitch/Dino-studio/actions/workflows/windows.yml/dispatches -f ref=RAMA   # en un Windows de verdad
```

Para mirar los dinos con todas sus poses, sirve esta carpeta y abre `muestra-dinos.html`. Necesitan Playwright. Para usar el estudio en un navegador, sin crear videos, basta con servir esta carpeta y abrir `index.html`.

## Licencias

- Motor, dibujos y sonidos de Mocha Dinos: ver `motor/licencias/`. Letras Baloo 2 y Lilita One: SIL OFL.
- MediaPipe: Apache 2.0 (`licencias/MediaPipe-Apache-2.0.txt`).
- FFmpeg corre como programa aparte y es GPL 3: ver `licencias/FFMPEG.md`.
- Electron: MIT. Su licencia y las de Chromium van junto al programa instalado.
