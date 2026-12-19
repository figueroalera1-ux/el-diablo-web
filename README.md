# El Diablo de Riosucio · Publicidad con Inteligencia

Sitio web estático de **El Diablo de Riosucio**: publicidad, diseño, impresión, eventos, personalización, automatizaciones con IA y seguridad de sitios. Un solo `index.html` con hoja de estilos y JavaScript separados, más demos interactivas en carpetas propias.

- Sitio temporal: <https://eldiabloderiosucio.duckdns.org>
- Dominio final: `eldiabloderiosucio.com` (pendiente de registrar y apuntar al VPS)
- WhatsApp: [+52 561 921 9350](https://wa.me/525619219350)
- Correo: diabloderiosucio@gmail.com
- Instagram: [@eldiabloderiosucio](https://www.instagram.com/eldiabloderiosucio/)

## Estructura

```text
EL_DIABLO_WEB/
├── index.html                 Página principal
├── css/
│   └── estilos.css            Tokens del sistema + estilos del sitio + 404
├── js/
│   └── main.js                Carrusel, demos, formulario y WhatsApp
├── img/
│   ├── logos/                 Logos oficiales, monograma y favicons
│   ├── graficos/              Sello ADN, arte de línea del header, recursos gráficos
│   ├── portafolio/            Capturas de las demos (invitaciones, boda, menú)
│   ├── invitaciones/          Capas SVG de la escena de boda del hero
│   └── og/portada.jpg         Imagen para compartir en redes (1200×630)
├── audio/
│   └── ambient.mp3            Audio de las invitaciones
├── demos/                     Demos autocontenidas (aceptan ?abierta=1)
│   ├── invitaciones/          XV (3 temas), boda, cumpleaños, bautizo, graduación, reunión y simposium
│   ├── album-fiesta/          Álbum colaborativo: invitados suben y descargan fotos
│   ├── automatizacion/        Call center + CRM (Pizzería Don Diablo)
│   ├── sitio-web/             Café La Palma
│   └── manual-identidad/      Manual de marca + guía IMPI
├── invitaciones/              Demos antiguas (se conservan, ya no se enlazan)
├── menus/la-palma/            Demo antigua del menú QR (se conserva)
├── favicon.ico
├── 404.html
├── robots.txt
├── .nojekyll                  Necesario para GitHub Pages
├── .gitignore
├── README.md
├── docs/                      Sistema de diseño, tokens y documentación de apoyo
└── tools/                     Utilidades de desarrollo (no se publican)
    ├── preparar_web.py        Sincroniza demos desde SISTEMA_INVITACIONES / MENU_QR_DEMO
    ├── empaquetar_web.py      Arma EL_DIABLO_WEB.zip listo para subir al VPS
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
- **Reglas de diseño y tokens:** `docs/DESIGN.md`, `docs/design-tokens.json`, `docs/tokens.css`.
- **Leyes del proyecto para agentes:** `docs/AGENTS.md`.

Contacto real (no cambiar): WhatsApp `525619219350`, correo `diabloderiosucio@gmail.com`, Instagram `@eldiabloderiosucio`.

## Cómo publicar

### Empaquetar para el VPS

```powershell
python tools\empaquetar_web.py
```

Genera `C:\Users\studi\Documents\proyecto\EL_DIABLO_WEB.zip` con solo los archivos publicables. En el VPS (AlmaLinux, IP del VPS), con el ZIP descomprimido en `/root/EL_DIABLO_WEB`:

```bash
sudo bash tools/vps/instalar_vps.sh eldiabloderiosucio.duckdns.org
```

Cuando exista `eldiabloderiosucio.com` (registro A de `@` y `www` al VPS):

```bash
sudo bash tools/vps/instalar_vps.sh eldiabloderiosucio.com www.eldiabloderiosucio.com
sudo certbot --nginx -d eldiabloderiosucio.com -d www.eldiabloderiosucio.com --redirect -m diabloderiosucio@gmail.com --agree-tos --no-eff-email
```

### GitHub Pages

El sitio se publica automaticamente en **GitHub Pages** con GitHub Actions:

- URL actual: <https://figueroalera1-ux.github.io/el-diablo-web/>
- Workflow: `.github/workflows/deploy-pages.yml` (se ejecuta en cada push a `main`).
- Pages solo sirve el contenido publico: `index.html`, `404.html`, `favicon.ico`, `robots.txt`, `.nojekyll`, `css/`, `js/`, `img/`, `audio/`, `invitaciones/`, `menus/` y `demos/`.
- `tools/`, `docs/`, `.opencode/` y `README.md` no se publican en Pages.
- Source configurado en **Settings -> Pages -> Source: GitHub Actions**.
- Al migrar a `eldiabloderiosucio.com`: configurar el dominio personalizado en Settings -> Pages, actualizar `og:image`, `og:url`, `twitter:image` y `canonical` en `index.html`, y el `<base href>` de `404.html`.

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
