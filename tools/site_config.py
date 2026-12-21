"""Configuracion de publicacion de EL_DIABLO_WEB.

Para migrar al dominio final solo cambia SITIO_URL (siempre con "/" al final),
vuelve a construir/desplegar y listo: canonical, og:url, og:image,
twitter:image, el <base href> de 404.html, robots.txt y sitemap.xml se
actualizan solos en la salida publicada.

Tambien se puede sobreescribir sin tocar codigo con la variable de entorno
SITE_URL o con el argumento --url de tools/build_site.py.
"""
from __future__ import annotations

# URL publica principal del sitio (siempre con "/" al final).
SITIO_URL = "https://el-diablo-web.pages.dev/"

# Paginas incluidas en sitemap.xml: (ruta relativa a SITIO_URL, prioridad).
PAGINAS_SITEMAP = (
    ("", "1.0"),
    ("servicios/", "0.8"),
)
