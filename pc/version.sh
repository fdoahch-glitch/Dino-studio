#!/bin/sh
# Publica una versión: copia el actualizador a descargas/ y escribe version.json, que es lo que lee el programa al abrir.
#   sh pc/version.sh ruta/DinoStudio-Actualizar.exe 1.12
# El número tiene que ser el mismo con que se compiló (VN). NUCLEO va igual que en pc/principal.js.
set -e
R=$(cd "$(dirname "$0")/.." && pwd); mkdir -p "$R/descargas"; cp "$1" "$R/descargas/DinoStudio-Actualizar.exe"; cd "$R/descargas"
N=$(sed -n 's/^const NUCLEO = \([0-9]*\).*/\1/p' "$R/pc/principal.js")
printf '{"version":"%s","exe":"DinoStudio-Actualizar.exe","peso":%s,"sha256":"%s","nucleo":%s}\n' "$2" "$(wc -c < DinoStudio-Actualizar.exe | tr -d ' ')" "$(sha256sum DinoStudio-Actualizar.exe | cut -d' ' -f1)" "$N" > version.json
cat version.json
