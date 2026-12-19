# El Diablo de Riosucio · Publicidad con Inteligencia — sitio del estudio

Sitio estático de una sola página. La **maqueta activa es `index.html` en la raíz del proyecto**
(antes vivía duplicada en `estilo_logo/`, ya se consolidó aquí).

## Cómo verlo

- Abrir `C:\Users\studi\Documents\proyecto\EL_DIABLO_WEB\index.html` en el navegador.
- Todo usa rutas relativas (`assets/…`, `demos/…`, `tokens.css`), así que funciona sin servidor local
  y el ZIP empaquetado se comporta igual al publicarlo en la raíz del dominio.

## Sistema de diseño

Antes de tocar HTML, CSS o JS: leer `DESIGN.md`, `design-tokens.json` y `tokens.css`.
`index.html` importa `tokens.css` en el `<head>` y **no inventa valores** para color, tipografía,
espacio, radios, sombras ni duraciones.

- **Títulos:** Barlow, en caja baja, con **contraste de pesos** (400 en la parte larga + 800 en la frase clave).
- **Cuerpo e interfaz:** Montserrat.
- **Etiquetas y numerales:** Montserrat 700 en mayúsculas, tracking `0.14em`.
- **Fondo predominante blanco** (`#FBF8F2` / `#FFFDF8`), tinta `#0A0908`, acento naranja `#E25328`.
- **Cero degradados** en fondos, textos y luces.

Reglas de marca (estrictas):
- El **logo solo va completo**: negro sobre claro, blanco sobre tinta. **Nunca sobre naranja**, fotos ni degradados.
- La **máscara** nunca se usa sola sin el nombre “El Diablo de Riosucio”.
- Ortografía: siempre **Riosucio**.
- El naranja es acento (cintillo, botón, ticker). Nunca texto naranja pequeño sobre claro: ahí va `#9E3111`.

## Estructura del proyecto

```
EL_DIABLO_WEB/
├─ index.html                  Maqueta activa (una sola página, HTML+CSS+JS)
├─ tokens.css                  Tokens del sistema (se importa en el <head>)
├─ DESIGN.md                   Sistema visual y reglas
├─ design-tokens.json          Mismos tokens en JSON
├─ assets/
│  ├─ logos/                   Logos oficiales, monograma y favicons
│  ├─ invitaciones/            Capas SVG de la escena de boda del hero (estudio, flores, novios)
│  ├─ demos/                   Capturas usadas en la sección Experiencia
│  └─ audio/                   Audio de las invitaciones
├─ demos/                      Demos autocontenidas (aceptan ?abierta=1)
│  ├─ invitaciones/xv-valeria, boda-ana-luis, cumple-infantil
│  ├─ automatizacion/          Call center + CRM (Pizzería Don Diablo)
│  ├─ sitio-web/               Café La Palma
│  └─ manual-identidad/        Manual de marca + guía IMPI
├─ invitaciones/               Demos antiguas (se conservan, ya no se enlazan)
├─ menus/la-palma/             Demo antigua del menú QR (se conserva)
├─ vps/instalar_vps.sh         Instalador Nginx + certbot para el VPS
├─ empaquetar_web.py           Arma EL_DIABLO_WEB.zip listo para subir
└─ preparar_web.py             Sincroniza demos desde SISTEMA_INVITACIONES / MENU_QR_DEMO
```

## Logos y favicons (`assets/logos/`)

| Archivo | Uso |
|---|---|
| `logo-alargado-negro.png` / `logo-alargado-blanco.png` | Logo alargado (nombre completo en una línea): header y footer, en blanco sobre base tinta; sección Marca en negro |
| `logo-completo-vertical-negro.png` | Versión vertical, uso secundario |
| `imagotipo-cuadrado-negro.png` / `-blanco.png` | Bloque de marca cuadrado |
| `mascara-negra.png` / `mascara-blanca.png` | Recorte de la máscara (solo acompaña al emblema del hero) |
| `FAVCON.svg` | Monograma oficial con la “A” invertida (favicon enviado por el usuario) |
| `favicon-16/32/48/64/96.png`, `apple-touch-icon.png`, `icon-512.png`, `favicon.ico` | Rasterizados del monograma sobre base tinta |
| `FAVCON ALARGADO-1.png` | Archivo fuente del logo alargado (sin recortar) |

Los originales sin recortar siguen intactos en `concepto\logo png ok\`.

## Datos de contacto reales

- WhatsApp: `525619219350` (`+52 561 921 9350`). Los enlaces `[data-wa]` se generan por JS a `https://wa.me/525619219350?text=…`.
- Correo: `diabloderiosucio@gmail.com` (**nunca** `eldiabloderiosucio@gmail.com`, es de otra persona).
- Instagram: `https://www.instagram.com/eldiabloderiosucio/`.
- El correo es Gmail: no requiere buzones ni registros MX en el dominio.

## Comandos de trabajo

- `npm run shots -- index.html` — capturas 1440 y 390 en `.shots/`.
- `npm run audit` — detector de anti-patrones (`npx impeccable detect --no-advisory .`).
- `python empaquetar_web.py` — genera `..\EL_DIABLO_WEB.zip` con `index.html`, `tokens.css`, `assets/`, `demos/`, `invitaciones/` y `menus/`.
- `python preparar_web.py` — solo si cambian las demos de invitaciones o el menú QR.

## Estado

- Diseño rediseñado (fondo blanco, Barlow + Montserrat, títulos con altas y bajas, cero degradados).
- Header con el logo alargado en blanco sobre **base negra**, sobre header blanco.
- Favicon: monograma con la “A” invertida.
- Demos embebidas en el móvil del sitio (iframe perezoso escalado) + enlaces para abrirlas completas.
- **Pendiente:** sustituir los 3 placeholders “Foto real aquí” de la sección El taller por fotos reales y publicar.
