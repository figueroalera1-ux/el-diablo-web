#!/usr/bin/env python3
"""Empaqueta la web publicable de El Diablo de Riosucio (Publicidad con Inteligencia).

El sitio vive en la raíz del proyecto con esta estructura:

    index.html
    css/estilos.css
    js/main.js
    img/...           logos, gráficos, portafolio, invitaciones y og/portada.jpg
    audio/...
    demos/...         demos autocontenidas (invitaciones, automatización, sitio web, manual)
    invitaciones/...  demos antiguas (se conservan)
    menus/...         demo antigua del menú QR (se conserva)
    favicon.ico, 404.html, robots.txt

El ZIP conserva esas mismas rutas relativas, listo para subir al VPS o publicar.
No incluye documentación, herramientas de desarrollo ni configuración local.

Uso:
    python tools/empaquetar_web.py

Genera: ../EL_DIABLO_WEB.zip
"""
from __future__ import annotations

import zipfile
from pathlib import Path

WEB = Path(__file__).resolve().parent.parent
SALIDA = WEB.parent / "EL_DIABLO_WEB.zip"
RAICES = ("css", "js", "img", "audio", "demos", "invitaciones", "menus")
ARCHIVOS_SUELTOS = ("index.html", "favicon.ico", "404.html", "robots.txt")
EXCLUIR_SUFIJOS = {".py", ".md", ".pyc", ".bak", ".json", ".txt"}
EXCLUIR_NOMBRES = {
    "__pycache__", ".DS_Store", "Thumbs.db", "docs", "tools", "vps",
    "node_modules", ".opencode", ".impeccable", ".shots", "refs", "scripts",
    "concepto", "ESTADO", "estilo_logo", "_bisect", ".git", ".github", ".gitignore",
}


def _agregar_arbol(zf: zipfile.ZipFile, base: Path, prefijo: str, archivos: list[str]) -> None:
    for p in sorted(base.rglob("*")):
        if not p.is_file():
            continue
        rel = p.relative_to(base)
        if any(part in EXCLUIR_NOMBRES for part in rel.parts):
            continue
        if p.suffix.lower() in EXCLUIR_SUFIJOS:
            continue
        destino = f"{prefijo}/{rel.as_posix()}"
        zf.write(p, destino)
        archivos.append(destino)


def main() -> int:
    indice = WEB / "index.html"
    if not indice.is_file():
        raise SystemExit("Falta index.html en la raiz del proyecto")

    archivos: list[str] = []
    with zipfile.ZipFile(SALIDA, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for nombre in ARCHIVOS_SUELTOS:
            ruta = WEB / nombre
            if ruta.is_file():
                zf.write(ruta, nombre)
                archivos.append(nombre)
        for nombre in RAICES:
            if (WEB / nombre).is_dir():
                _agregar_arbol(zf, WEB / nombre, nombre, archivos)

    total_mb = SALIDA.stat().st_size / (1024 * 1024)
    print(f"OK  {SALIDA}  ({len(archivos)} archivos, {total_mb:.2f} MB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
