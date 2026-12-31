#!/bin/sh
# vuelve a sacar src/00-data.js de las dos fotos del cartel (no están en el repositorio)
#   PLANO=plano.jpg RECREACION=recreacion.jpg sh juegos/ronda/mapa/hacer.sh
# necesita: pip install opencv-python-headless numpy scipy scikit-image shapely pillow
set -e
: "${PLANO:?falta la foto del plano}" "${RECREACION:?falta la foto de la recreación}"
PLANO=$(realpath "$PLANO") RECREACION=$(realpath "$RECREACION"); export PLANO RECREACION
cd "$(dirname "$0")/.." && mkdir -p mapa/tmp
for p in 1_rectificar 2_clases 3_ciudad 4_alturas 5_exportar; do echo "· $p"; python3 mapa/$p.py; done
