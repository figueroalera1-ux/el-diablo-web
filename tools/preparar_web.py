#!/usr/bin/env python3
"""Sincroniza las demos publicadas dentro de EL_DIABLO_WEB antes de subir a hosting.

Uso:
    python preparar_web.py

Copia:
    SISTEMA_INVITACIONES/publicadas/<slug>/  ->  EL_DIABLO_WEB/invitaciones/<slug>/
    MENU_QR_DEMO/index.html                  ->  EL_DIABLO_WEB/menus/la-palma/index.html

No borra carpetas ajenas que ya existan en invitaciones/.
"""
from __future__ import annotations

import shutil
from pathlib import Path

WEB = Path(__file__).resolve().parent.parent
PROYECTO = WEB.parent
PUBLICADAS = PROYECTO / "SISTEMA_INVITACIONES" / "publicadas"
MENU_DEMO = PROYECTO / "MENU_QR_DEMO" / "index.html"


def main() -> int:
    destino_inv = WEB / "invitaciones"
    destino_inv.mkdir(exist_ok=True)

    slugs = sorted(d.name for d in PUBLICADAS.iterdir() if d.is_dir() and (d / "index.html").is_file())
    for slug in slugs:
        destino = destino_inv / slug
        if destino.exists():
            shutil.rmtree(destino)
        shutil.copytree(PUBLICADAS / slug, destino)
        print(f"OK invitacion -> invitaciones/{slug}/")

    if MENU_DEMO.is_file():
        destino_menu = WEB / "menus" / "la-palma"
        destino_menu.mkdir(parents=True, exist_ok=True)
        shutil.copy2(MENU_DEMO, destino_menu / "index.html")
        print("OK menu       -> menus/la-palma/index.html")
    else:
        print(f"AVISO: no existe {MENU_DEMO}")

    if not slugs:
        print("AVISO: no hay invitaciones publicadas todavia.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
