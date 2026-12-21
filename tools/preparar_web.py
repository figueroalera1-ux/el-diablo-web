#!/usr/bin/env python3
"""Sincroniza el menú QR demo dentro de EL_DIABLO_WEB antes de subir a hosting.

Uso:
    python preparar_web.py

Copia:
    MENU_QR_DEMO/index.html -> EL_DIABLO_WEB/menus/la-palma/index.html
"""
from __future__ import annotations

import shutil
from pathlib import Path

WEB = Path(__file__).resolve().parent.parent
PROYECTO = WEB.parent
MENU_DEMO = PROYECTO / "MENU_QR_DEMO" / "index.html"


def main() -> int:
    if MENU_DEMO.is_file():
        destino_menu = WEB / "menus" / "la-palma"
        destino_menu.mkdir(parents=True, exist_ok=True)
        shutil.copy2(MENU_DEMO, destino_menu / "index.html")
        print("OK menu       -> menus/la-palma/index.html")
    else:
        print(f"AVISO: no existe {MENU_DEMO}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
