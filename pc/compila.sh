#!/bin/sh
# Arma el instalador de Windows de Dino Studio, con Electron y FFmpeg adentro.
# Necesita node, npm, unzip y makensis (paquete nsis):
#   ELECTRON=electron-v45.8.2-win32-x64.zip FFMPEG=ffmpeg-8.1.2-essentials_build.zip sh pc/compila.sh DinoStudio-Instalar.exe
# Junto al instalador deja DinoStudio-Actualizar.exe, que trae solo las pantallas y el motor y va en descargas/.
# EXTRA=carpeta agrega personajes .dino de regalo. CARPETA=ruta deja ahí el programa sin instalar.
set -e
D=$(cd "$(dirname "$0")" && pwd); R=$(dirname "$D"); T=$(mktemp -d); O=${1:-DinoStudio-Instalar.exe}
case $O in /*) ;; *) O=$PWD/$O;; esac
VC=${VC:-$(git -C "$R" rev-list --count HEAD)}; VN=${VN:-1.$VC}; P=$T/p; A=$P/resources/app
mkdir -p "$P" "$T/ff"; unzip -q "$ELECTRON" -d "$P"
rm -f "$P/resources/default_app.asar"
find "$P/locales" -name '*.pak' ! -name 'es*.pak' ! -name 'en-US.pak' -delete
mkdir -p "$A/app" "$P/resources/ffmpeg"; cp "$D/principal.js" "$D/puente.js" "$D/video.js" "$A/"
unzip -q "$FFMPEG" '*/bin/ffmpeg.exe' '*/LICENSE' '*/README.txt' -d "$T/ff"
cp "$T"/ff/*/bin/ffmpeg.exe "$P/resources/ffmpeg/"; cp "$T"/ff/*/LICENSE "$P/resources/ffmpeg/LICENCIA-GPL.txt"; cp "$T"/ff/*/README.txt "$P/resources/ffmpeg/"; cp "$R/licencias/FFMPEG.md" "$P/resources/ffmpeg/"
sed "s/\"0.0.0\"/\"$VN.0\"/" "$D/package.json" > "$A/package.json"
cp -r "$R/index.html" "$R/estudio" "$R/motor" "$R/licencias" "$A/app/"
if [ -n "$EXTRA" ]; then mkdir -p "$A/extra"; cp "$EXTRA"/*.dino "$A/extra/"; fi
mv "$P/electron.exe" "$P/DinoStudio.exe"
(cd "$T" && npm init -y >/dev/null && npm i --silent --no-audit --no-fund resedit@3.1.1)
cp "$D/marca.mjs" "$T/"; node "$T/marca.mjs" "$P/DinoStudio.exe" "$D/icono.ico" "$VN"
# el actualizador no lleva los personajes de regalo: se publica en el repositorio
mkdir -p "$T/u/resources"; cp -r "$A" "$T/u/resources/app"; rm -rf "$T/u/resources/app/extra"
makensis -V2 -DSOLOPROGRAMA -DSALIDA="$(dirname "$O")/DinoStudio-Actualizar.exe" -DCARPETA="$T/u" -DVERSION="$VN" -DICONO="$D/icono.ico" "$D/instalador.nsi"
makensis -V2 -DSALIDA="$O" -DCARPETA="$P" -DVERSION="$VN" -DICONO="$D/icono.ico" "$D/instalador.nsi"
if [ -n "$CARPETA" ]; then mkdir -p "$CARPETA"; cp -r "$P/." "$CARPETA/"; fi
rm -rf "$T"; echo "OK $O versión $VN"
