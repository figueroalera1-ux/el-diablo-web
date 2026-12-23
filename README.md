# El Diablo de Riosucio · Publicidad con Inteligencia

Sitio web estático de **El Diablo de Riosucio**: publicidad, diseño, impresión, eventos, personalización, automatizaciones con IA y seguridad de sitios. Un solo `index.html` con hoja de estilos y JavaScript separados, más demos interactivas en carpetas propias.

- Sitio principal (Cloudflare Pages): <https://el-diablo-web.pages.dev/>
- Dominio final: `eldiabloderiosucio.com` (pendiente de registrar; al comprarlo se conecta a Cloudflare Pages)
- Espejo en GitHub Pages: <https://figueroalera1-ux.github.io/el-diablo-web/>
- Sitio temporal en VPS: <https://eldiabloderiosucio.duckdns.org>
- WhatsApp: [+52 561 921 9350](https://wa.me/525619219350)
- Correo: diabloderiosucio@gmail.com
- Instagram: [@eldiabloderiosucio](https://www.instagram.com/eldiabloderiosucio/)

## Actualización diciembre 2026 (publicación inmediata)

- **Portada slide 1:** ahora presenta la invitación demo de **Karen & Oscar** (monograma K&O en plata, enramado y foto de pareja; 13 s en bucle). Se sirven variantes AVIF/WebP de las fotos del hero y el video del taller se optimizó a 720p (`taller_uniformes_720.mp4`).
- **Galería de demos de invitaciones digitales** (`#demos`, dentro de Eventos): 8 invitaciones navegables publicadas en `demos/invitaciones/<slug>/` (Daniela cumple 8, Carlos & Raquel, Karen & Oscar, Yessi XV, Mateo cumple 6, Andrea XV, Congreso Salones 2027 y Melissa & Jonathan). Son demos de muestra; cuando lleguen invitaciones reales se sustituyen o se agregan ejecutando su build y `python tools/build_site.py`.
- **Paquetes** (`#paquetes`): tres rutas de trabajo (invitación digital a medida, sitio web + menú QR, automatización con IA + CRM) con lista de entregables y CTA a WhatsApp. Los precios se cotizan según alcance.
- **Conversión:** botón flotante de WhatsApp en escritorio, barra fija existente en móvil, CTA por demo y por paquete, formulario de contacto con validación y enlace de respaldo.
- **SEO y confianza:** datos estructurados JSON-LD (`ProfessionalService`, `WebSite`, `FAQPage` con las 11 preguntas), metadatos Open Graph corregidos, `sitemap.xml`, `canonical` y `_headers` con HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` y caché.
- **Analítica ligera:** `js/main.js` empuja eventos a `window.dataLayer` y al evento `dd:track` (`whatsapp_click`, `demo_open`, `lead_whatsapp_open`, `taller_video_play`, `scroll_depth`, `email_click`, `call_click`). Si se instala GA4/GTM, Plausible o Cloudflare Web Analytics, se conectan sin tocar los botones.
- **Demos en el repositorio:** los builds limpios de las invitaciones viven en `demos/invitaciones/<slug>/` y se publican junto con el sitio (también en GitHub Pages y Cloudflare). Las imágenes pesadas de Yessi XV se optimizaron a WebP. Para actualizar una demo, reemplaza su carpeta y ejecuta `python tools/build_site.py`.
- **Próximos pasos acordados (no incluidos aún):** comprar `eldiabloderiosucio.com`, migrar el dominio canónico cuando esté registrado, y contratar en Namecheap un VPS más grande para WhatsApp, este sitio y Tiendas Drakkar (además de renovar Tiendas Drakkar).

## Estructura

```text
EL_DIABLO_WEB/
├── index.html                 Página principal
├── css/
│   └── estilos.css            Tokens del sistema + estilos del sitio + 404
├── js/
│   └── main.js                Carrusel, formulario y WhatsApp
├── img/
│   ├── logos/                 Logos oficiales, monograma y favicons
│   ├── graficos/              Sello ADN, arte de línea del header, recursos gráficos
│   ├── portafolio/            Capturas de las demos (menú)
│   ├── invitaciones/          Capas SVG de la escena de boda del hero
│   └── og/portada.jpg         Imagen para compartir en redes (1200×630)
├── audio/
│   └── ambient.mp3            Audio ambiental
├── demos/                     Demos autocontenidas (aceptan ?abierta=1)
│   ├── automatizacion/        Call center + CRM (Pizzería Don Diablo)
│   ├── sitio-web/             Café La Palma
│   └── manual-identidad/      Manual de marca + guía IMPI
├── menus/la-palma/            Demo del menú QR
├── favicon.ico
├── 404.html
├── robots.txt                 Con marcador __SITE_URL__ para el sitemap
├── wrangler.toml              Config de Cloudflare Pages (proyecto el-diablo-web, salida dist/)
├── .nojekyll                  Necesario para GitHub Pages
├── .gitignore
├── README.md
├── docs/                      Sistema de diseño, tokens y documentación de apoyo
├── dist/                      Salida publicable generada por build_site.py (no se versiona)
└── tools/                     Utilidades de desarrollo (no se publican)
    ├── site_config.py         ÚNICO lugar con la URL pública del sitio (SITIO_URL)
    ├── build_site.py          Construye dist/ con URL/base sustituidas, sitemap y _headers
    ├── empaquetar_web.py      Construye dist/ y arma EL_DIABLO_WEB.zip
    ├── preparar_web.py        Sincroniza el menú QR demo desde MENU_QR_DEMO
    ├── cloudflare/_headers    Cabeceras de seguridad y caché para Cloudflare Pages
    ├── scripts/shots.mjs      Capturas de control con Playwright
    ├── vps/instalar_vps.sh    Instalador Nginx + certbot
    ├── refs/                  Referencias visuales
    ├── package.json
    └── package-lock.json
```

## Cómo verlo en local

Todo usa rutas relativas, así que puedes abrir `index.html` directo en el navegador. Si prefieres servidor local:

```powershell
cd C:\Users\studi\Documents\proyecto\EL_DIABLO_WEB
python -m http.server 8080
```

Y entra a <http://localhost:8080/>.

## Cómo editar

- **Estilos:** `css/estilos.css` (incluye los tokens al inicio; no hay que tocar `index.html` para estilos).
- **Interacción:** `js/main.js`.
- **Imágenes y logos:** `img/`.
- **Contenido de la página:** `index.html`.
- **URL pública del sitio:** `tools/site_config.py` (`SITIO_URL`). No escribas URLs absolutas del dominio en el HTML: usa `__SITE_URL__` (con `/` final) y `__BASE_PATH__` (solo en el `<base>` de `404.html`); `tools/build_site.py` los sustituye al construir.
- **Reglas de diseño y tokens:** `docs/DESIGN.md`, `docs/design-tokens.json`, `docs/tokens.css`.
- **Leyes del proyecto para agentes:** `docs/AGENTS.md`.

Contacto real (no cambiar): WhatsApp `525619219350`, correo `diabloderiosucio@gmail.com`, Instagram `@eldiabloderiosucio`.

## Invitación de Yessi (recuperada de Freebuff)

La invitación original de XV años de Yessi, hecha en Freebuff, se recuperó aparte en `..\INVITACION_YESSI_XV\` y no forma parte de este sitio.

## Cómo publicar

La URL publica del sitio vive en un solo lugar: `tools/site_config.py` (`SITIO_URL`). Al construir, `tools/build_site.py` copia solo el contenido publico a `dist/` y sustituye los marcadores `__SITE_URL__` y `__BASE_PATH__` en `index.html`, `servicios/index.html`, `404.html` y `robots.txt`; ademas deduce la ruta base de la URL, genera `sitemap.xml` y copia `_headers` de Cloudflare.

### Cloudflare Pages (principal)

- URL actual: <https://el-diablo-web.pages.dev/>
- Proyecto: `el-diablo-web` (configurado en `wrangler.toml`, salida `dist/`).

Construir en local:

```powershell
python tools\build_site.py
```

Genera `dist/` con solo el contenido publicable (63 archivos).

Subirlo a Cloudflare Pages:

- **Desde el panel (rapido):** Workers & Pages -> Create -> Pages -> Upload assets -> subir la carpeta `dist` con el nombre de proyecto `el-diablo-web`.
- **Desde consola:** `npx wrangler login` y luego `npx wrangler pages deploy` (toma `name` y `pages_build_output_dir` de `wrangler.toml`).
- **Automatico en cada push (recomendado):** en Cloudflare Pages -> Settings -> Builds & deployments, conecta el repositorio de GitHub y usa:
  - Build command: `python3 tools/build_site.py`
  - Build output directory: `dist`
  - Root directory: vacio

### Migrar a eldiabloderiosucio.com

1. Registrar el dominio (recomendado: Cloudflare Registrar).
2. En Cloudflare Pages -> Custom domains, agregar `eldiabloderiosucio.com` y `www.eldiabloderiosucio.com`. Con el dominio en Cloudflare, los registros DNS se crean solos. Redirigir `www` a la raiz con una Redirect Rule.
3. Cambiar la URL en un solo lugar: editar `SITIO_URL` en `tools/site_config.py` a `https://eldiabloderiosucio.com/` y hacer push. Alternativa sin tocar codigo: definir la variable de entorno `SITE_URL=https://eldiabloderiosucio.com/` en Cloudflare Pages y redesplegar. No hay que editar HTML: `canonical`, `og:url`, `og:image`, `twitter:image`, el `<base href>` de `404.html`, `robots.txt` y `sitemap.xml` se regeneran solos.
4. Verificar `https://eldiabloderiosucio.com/`, `/servicios/` y una URL inexistente (debe salir el 404).

### GitHub Pages (espejo)

- URL: <https://figueroalera1-ux.github.io/el-diablo-web/>
- Workflow: `.github/workflows/deploy-pages.yml`; construye con `python3 tools/build_site.py --url https://figueroalera1-ux.github.io/el-diablo-web/ --out _site` (base `/el-diablo-web/`) y publica al hacer push a `main`.
- Solo se publica el contenido generado en `_site`; `tools/`, `docs/`, `.opencode/`, `README.md` y `dist/` no se publican.

### Empaquetar / VPS (opcional)

```powershell
python tools\empaquetar_web.py
```

Genera `dist/` y `C:\Users\studi\Documents\proyecto\EL_DIABLO_WEB.zip` con solo los archivos publicables (63 archivos). Acepta `--url https://eldiabloderiosucio.com/` para fijar otra URL publica. En el VPS (AlmaLinux, IP del VPS), con el ZIP descomprimido en `/root/EL_DIABLO_WEB`:

```bash
sudo bash tools/vps/instalar_vps.sh eldiabloderiosucio.duckdns.org
```

Cuando exista `eldiabloderiosucio.com` (registro A de `@` y `www` al VPS):

```bash
sudo bash tools/vps/instalar_vps.sh eldiabloderiosucio.com www.eldiabloderiosucio.com
sudo certbot --nginx -d eldiabloderiosucio.com -d www.eldiabloderiosucio.com --redirect -m diabloderiosucio@gmail.com --agree-tos --no-eff-email
```

## Herramientas de desarrollo

```powershell
cd tools
npm install
npm run shots                  # capturas 1440 y 390 en ../.shots
npm run audit                  # revisión de anti-patrones de diseño
```

Node resuelve `playwright` desde `EL_DIABLO_WEB\node_modules` (ya instalado en esta máquina) o desde `tools\node_modules` si instalas ahí. Las capturas y dependencias están en `.gitignore`.

## Créditos y notas

- El Diablo de Riosucio · Publicidad con Inteligencia. Pachuca, Hidalgo y todo México.
- La marca, el logotipo y la máscara son de El Diablo de Riosucio.
- Archivo histórico de la etapa anterior del sitio: `docs/archivo/`.
