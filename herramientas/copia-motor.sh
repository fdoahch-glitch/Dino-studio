#!/bin/sh
# Trae el motor de Mocha Dinos tal cual, sin cambiarle nada.
# Uso: sh herramientas/copia-motor.sh ../dino-crasher
set -e
O=${1:-../dino-crasher}; D=$(cd "$(dirname "$0")/.." && pwd)/motor
rm -rf "$D"; mkdir -p "$D"
cp -r "$O/src" "$O/estilo.css" "$O/licencias" "$D/"
cp "$O/index.html" "$D/index.html"
for f in manifest.json icono.png icono.svg; do [ -f "$O/$f" ] && cp "$O/$f" "$D/"; done
(cd "$O" && git log -1 --format='Mocha Dinos %h, %cs') > "$D/VERSION.txt" 2>/dev/null || true
echo "Motor copiado: $(cat "$D/VERSION.txt")"
