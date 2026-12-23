#!/usr/bin/env python3
"""Construye la salida publicable de EL_DIABLO_WEB.

Copia solo el contenido publico (sin tools, docs, README ni archivos de
desarrollo) a una carpeta limpia y sustituye los marcadores de la URL del
sitio:

    __SITE_URL__   -> URL publica principal, siempre terminada en "/"
    __BASE_PATH__  -> ruta base del sitio ("/" o "/el-diablo-web/")

La URL se toma, en orden de prioridad:
    1. --url de la linea de comandos
    2. variable de entorno SITE_URL
    3. tools/site_config.py (SITIO_URL)

La ruta base se deduce sola de la URL, asi que al migrar de
https://el-diablo-web.pages.dev/ a https://eldiabloderiosucio.com/ no hay
que tocar nada mas.

Uso:
    python tools/build_site.py
    python tools/build_site.py --url https://eldiabloderiosucio.com/
    python tools/build_site.py --url https://figueroalera1-ux.github.io/el-diablo-web/ --out _site

Genera por defecto: dist/
"""
from __future__ import annotations

import argparse
import os
import re
import shutil
import sys
from pathlib import Path
from urllib.parse import urlparse

WEB = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from site_config import PAGINAS_SITEMAP, SITIO_URL  # noqa: E402

SALIDA_POR_DEFECTO = WEB / "dist"
RAICES = ("css", "js", "img", "audio", "demos", "menus", "servicios")
ARCHIVOS_SUELTOS = ("index.html", "404.html", "favicon.ico", "robots.txt")
EXCLUIR_SUFIJOS = {".py", ".md", ".pyc", ".bak", ".json", ".txt"}
EXCLUIR_NOMBRES = {
    "__pycache__", ".DS_Store", "Thumbs.db", "docs", "tools", "vps",
    "node_modules", ".opencode", ".impeccable", ".shots", "refs", "scripts",
    "concepto", "ESTADO", "estilo_logo", "_bisect", ".git", ".github", ".gitignore",
}
# Originales pesados que ya no se sirven en la página (se conservan en el repo,
# pero no se publican para aligerar el despliegue).
EXCLUIR_RELATIVOS = {
    "img/personalizacion/taller_uniformes.mp4",
    "img/invitaciones/boda/monograma_lyd.png",
    "img/invitaciones/boda/pareja_boda.png",
    "img/logos/LOGO VECTOR.jpg",
    "img/logos/mascara vector  .jpg",
    "img/logos/mascara color solido .jpg",
}
ARCHIVOS_TEXTO = {".html", ".htm", ".txt", ".xml", ".css", ".js", ".svg"}
MARCADOR_URL = "__SITE_URL__"
MARCADOR_BASE = "__BASE_PATH__"
HEADERS_CLOUDFLARE = Path(__file__).resolve().parent / "cloudflare" / "_headers"

# Las invitaciones digitales navegables viven en demos/invitaciones/<slug>/ dentro
# del repositorio y se copian con el resto de la carpeta demos/.


def normalizar_url(url: str) -> str:
    url = (url or "").strip()
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise SystemExit(f"URL no valida para el sitio: {url!r} (usa https://dominio/)")
    if parsed.query or parsed.fragment:
        raise SystemExit(f"La URL del sitio no debe llevar query ni fragmento: {url!r}")
    ruta = parsed.path or "/"
    if not ruta.endswith("/"):
        ruta += "/"
    return f"{parsed.scheme}://{parsed.netloc}{ruta}"


def base_desde_url(url: str) -> str:
    ruta = urlparse(url).path or "/"
    if not ruta.startswith("/"):
        ruta = "/" + ruta
    if not ruta.endswith("/"):
        ruta += "/"
    return ruta


def url_efectiva(url_cli: str | None = None) -> str:
    return normalizar_url(url_cli or os.environ.get("SITE_URL") or SITIO_URL)


def _limpiar_destino(destino: Path) -> None:
    destino = destino.resolve()
    if destino == WEB.resolve() or destino == WEB.parent.resolve() or destino.parent == destino:
        raise SystemExit(f"Destino no permitido para limpiar: {destino}")
    if destino.exists():
        shutil.rmtree(destino)
    destino.mkdir(parents=True, exist_ok=True)


def _sustituir(texto: str, url: str, base: str) -> str:
    return texto.replace(MARCADOR_URL, url).replace(MARCADOR_BASE, base)


def _copiar_archivo(origen: Path, destino: Path, url: str, base: str) -> None:
    destino.parent.mkdir(parents=True, exist_ok=True)
    if origen.suffix.lower() in ARCHIVOS_TEXTO:
        texto = origen.read_text(encoding="utf-8")
        destino.write_text(_sustituir(texto, url, base), encoding="utf-8", newline="\n")
    else:
        shutil.copy2(origen, destino)


def _es_excluido(rel: Path) -> bool:
    return (
        any(part in EXCLUIR_NOMBRES for part in rel.parts)
        or rel.suffix.lower() in EXCLUIR_SUFIJOS
        or rel.as_posix() in EXCLUIR_RELATIVOS
    )


def _sitemap(url: str) -> str:
    lineas = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for ruta, prioridad in PAGINAS_SITEMAP:
        lineas.append("  <url>")
        lineas.append(f"    <loc>{url}{ruta}</loc>")
        lineas.append(f"    <priority>{prioridad}</priority>")
        lineas.append("  </url>")
    lineas.append("</urlset>")
    return "\n".join(lineas) + "\n"


def construir_salida(
    destino: Path | str = SALIDA_POR_DEFECTO,
    url: str | None = None,
) -> dict[str, object]:
    """Construye la carpeta publicable y devuelve un resumen."""
    if not (WEB / "index.html").is_file():
        raise SystemExit("Falta index.html en la raiz del proyecto")

    url_final = url_efectiva(url)
    base_final = base_desde_url(url_final)
    destino = Path(destino)
    if not destino.is_absolute():
        destino = WEB / destino
    destino = destino.resolve()
    _limpiar_destino(destino)

    copiados: list[str] = []
    for nombre in ARCHIVOS_SUELTOS:
        ruta = WEB / nombre
        if ruta.is_file():
            _copiar_archivo(ruta, destino / nombre, url_final, base_final)
            copiados.append(nombre)

    for nombre in RAICES:
        raiz = WEB / nombre
        if not raiz.is_dir():
            continue
        for origen in sorted(raiz.rglob("*")):
            if not origen.is_file():
                continue
            rel = origen.relative_to(WEB)
            if _es_excluido(rel):
                continue
            _copiar_archivo(origen, destino / rel, url_final, base_final)
            copiados.append(rel.as_posix())

    (destino / "sitemap.xml").write_text(_sitemap(url_final), encoding="utf-8", newline="\n")
    copiados.append("sitemap.xml")

    # Resumen de las demos de invitaciones publicadas (ya copiadas con demos/)
    demos_incluidos: list[str] = []
    demos_raiz = destino / "demos" / "invitaciones"
    if demos_raiz.is_dir():
        for demo_dir in sorted(d for d in demos_raiz.iterdir() if d.is_dir()):
            if (demo_dir / "index.html").is_file():
                n = sum(1 for f in demo_dir.rglob("*") if f.is_file())
                demos_incluidos.append(f"{demo_dir.name} ({n} archivos)")
        if demos_incluidos:
            print("Demos de invitaciones incluidas: " + ", ".join(demos_incluidos))

    if HEADERS_CLOUDFLARE.is_file():
        shutil.copy2(HEADERS_CLOUDFLARE, destino / "_headers")
        copiados.append("_headers")
    else:
        print(f"AVISO: no existe {HEADERS_CLOUDFLARE}; se omite _headers")

    sin_sustituir: list[str] = []
    for archivo in destino.rglob("*"):
        if archivo.is_file() and archivo.suffix.lower() in ARCHIVOS_TEXTO:
            texto = archivo.read_text(encoding="utf-8")
            if MARCADOR_URL in texto or MARCADOR_BASE in texto:
                sin_sustituir.append(archivo.relative_to(destino).as_posix())
    if sin_sustituir:
        raise SystemExit("Quedaron marcadores sin sustituir en: " + ", ".join(sin_sustituir))

    return {
        "destino": destino,
        "url": url_final,
        "base": base_final,
        "archivos": sorted(copiados),
        "demos": demos_incluidos,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Construye la salida publicable de EL_DIABLO_WEB.")
    parser.add_argument("--url", help="URL publica del sitio (por defecto SITE_URL o tools/site_config.py)")
    parser.add_argument("--out", default=str(SALIDA_POR_DEFECTO), help="Carpeta de salida (por defecto dist)")
    args = parser.parse_args(argv)

    resumen = construir_salida(args.out, args.url)
    archivos = resumen["archivos"]
    print(f"OK  {resumen['destino']}")
    print(f"    URL:  {resumen['url']}")
    print(f"    Base: {resumen['base']}")
    print(f"    {len(archivos)} archivos")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
