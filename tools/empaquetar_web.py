#!/usr/bin/env python3
"""Empaqueta la web publicable de El Diablo de Riosucio (Publicidad con Inteligencia).

Primero construye la salida publica con tools/build_site.py (solo contenido
publico, con la URL del sitio ya sustituida) y luego la comprime en
../EL_DIABLO_WEB.zip, lista para subir al VPS, respaldar o publicar.

Uso:
    python tools/empaquetar_web.py
    python tools/empaquetar_web.py --url https://eldiabloderiosucio.com/

Genera:
    dist/                          (salida publica limpia)
    ../EL_DIABLO_WEB.zip           (mismo contenido comprimido)
"""
from __future__ import annotations

import argparse
import sys
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from build_site import SALIDA_POR_DEFECTO, construir_salida  # noqa: E402

WEB = Path(__file__).resolve().parent.parent
SALIDA_ZIP = WEB.parent / "EL_DIABLO_WEB.zip"


def empaquetar(zip_path: Path, url: str | None = None, destino: Path | str = SALIDA_POR_DEFECTO) -> tuple[Path, int, float, str]:
    resumen = construir_salida(destino, url)
    carpeta = Path(resumen["destino"])
    archivos = sorted(p for p in carpeta.rglob("*") if p.is_file())
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for ruta in archivos:
            zf.write(ruta, ruta.relative_to(carpeta).as_posix())
    total_mb = zip_path.stat().st_size / (1024 * 1024)
    return zip_path, len(archivos), total_mb, str(resumen["url"])


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Empaqueta EL_DIABLO_WEB.zip a partir de la salida publica.")
    parser.add_argument("--url", help="URL publica del sitio (por defecto SITE_URL o tools/site_config.py)")
    args = parser.parse_args(argv)

    zip_path, total, total_mb, url = empaquetar(SALIDA_ZIP, args.url)
    print(f"OK  {zip_path}  ({total} archivos, {total_mb:.2f} MB, URL {url})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
