# Relevo — El Diablo de Riosucio / EL_DIABLO_WEB

> Estado al 2026-12-18 (cierre de sesión). Este archivo es la memoria de la conversación nueva.
> Trabajar desde `C:\Users\studi\Documents\proyecto\EL_DIABLO_WEB` (o usar rutas absolutas).

## 1. Objetivo actual

Sitio de **El Diablo de Riosucio · Publicidad con Inteligencia** (siempre "Riosucio", nunca "Río Sucio").
Se vende publicidad digital e impresa **a la medida de cada cliente**, declarando la **IA como herramienta**
con criterio humano. El usuario irá pasando cambios poco a poco.

## 2. Qué cambió en esta sesión (2026-12-18)

1. **Consolidación en la raíz:** la maqueta activa ahora es `EL_DIABLO_WEB\index.html`; `assets/` y `demos/`
   se copiaron a la raíz y se borró el duplicado `estilo_logo/` (respaldo en `%TEMP%\opencode\estilo_logo_backup_20261218`).
   *Nota:* la carpeta `estilo_logo` quedó bloqueada por otro proceso y puede seguir existiendo; se puede borrar a mano.
   El `index.html` de la raíz anterior (versión genérica "Río Sucio") quedó respaldado en `index.html.bak`.
2. **Sistema de diseño nuevo:** se reescribieron `tokens.css`, `design-tokens.json` y `DESIGN.md`.
   - Títulos: **Barlow** en caja baja con **contraste de pesos** (400 + 800).
   - Cuerpo/interfaz: **Montserrat**. Etiquetas: Montserrat 700 mayúsculas.
   - **Fondo blanco predominante**, tinta y un solo acento naranja. **Cero degradados.**
3. **Header:** fondo blanco con el **logo alargado en blanco sobre base tinta** (`logo-alargado-blanco.png`),
   borde inferior naranja, nav en tinta, botón Cotizar naranja.
4. **Cintillo naranja (franja):** dice **"El Diablo · Publicidad con Inteligencia"**.
5. **Portada:** se quitó el discurso "artesanal / hecho a mano / sin IA". Ahora: publicidad **a la medida de
   cada cliente** y **convivencia con la inteligencia artificial** (IA como herramienta, criterio humano).
   Sello del emblema: "Con IA / criterio / humano". Etiqueta: "A tu gusto".
6. **Favicon:** el monograma con la **"A" invertida** (`FAVCON.svg`), regenerado a PNG/ICO y cacheado con `?v=2`.
7. **Logo alargado nuevo:** `assets/logos/logo-alargado-negro.png` y `logo-alargado-blanco.png`
   (recortados de `FAVCON ALARGADO-1.png`; el blanco recolorea las letras y conserva las barras naranjas).
8. **Anti-patrones:** `npx impeccable detect index.html` bajó de 32 a 6 hallazgos. Los 6 restantes están
   documentados como excepción de marca en `DESIGN.md` sección 10 (papel de marca, Montserrat pedida por el
   cliente, ticker/telón, y un `nested-cards` sin ubicación que da el detector).

## 3. Archivos clave

- `index.html` — maqueta activa (una sola página, HTML+CSS+JS). Importa `tokens.css`.
- `tokens.css`, `design-tokens.json`, `DESIGN.md`, `AGENTS.md` — sistema y reglas de trabajo.
- `assets/logos/` — logos oficiales, monograma y favicons (favicon = monograma con la "A" invertida).
- `assets/invitaciones/{estudio,flores,novios}.svg` — capas de la escena de boda del hero (600×900).
- `assets/demos/demo-boda-desktop.jpg` — captura usada en la sección Experiencia.
- `demos/` — demos autocontenidas: `invitaciones/{xv-valeria,boda-ana-luis,cumple-infantil}`,
  `automatizacion/`, `sitio-web/`, `manual-identidad/`. Todas aceptan `?abierta=1`.
- `invitaciones/` y `menus/la-palma/` — demos antiguas que se conservan (ya no se enlazan).
- `empaquetar_web.py` — reescrito: arma el ZIP con la raíz (`index.html`, `tokens.css`, `assets`, `demos`,
  `invitaciones`, `menus`) y excluye `estilo_logo`, `concepto`, `ESTADO`, `node_modules`, `vps`, `.opencode`, `refs`, `scripts`, `.shots`, `.py`, `.md`, `.json`, `.txt`, `.bak`.
- `preparar_web.py`, `vps/instalar_vps.sh`, `LEEME.md` — despliegue.
- `concepto/` — maqueta anterior; se conserva como referencia.

## 4. Pruebas realizadas (2026-12-18)

- `npm run shots -- index.html` → capturas 1440 y 390 sin fallos.
- Viewports 1440 / 768 / 390: `scrollWidth == innerWidth`, 0 imágenes rotas (13), 0 errores de consola,
  0 peticiones fallidas. Fuentes cargadas: solo **Montserrat** y **Barlow**.
- Header: fondo `rgb(255,253,248)`, logo `logo-alargado-blanco.png`; la base tinta arranca en el borde
  izquierdo (0 px en móvil, alineada a la grilla en escritorio) sin recortar el logo.
- Las 3 demos de invitación abren en el iframe con `is-open` y 0 imágenes rotas; abrir/cerrar funciona.
- ZIP extraído y probado: `tokens.css` aplica (`--accent-500: #E25328`), h1 en Barlow, logo alargado carga
  (`naturalWidth 4249`), todas las demos y assets responden.
- `npx impeccable detect index.html` → 6 hallazgos, todos documentados en `DESIGN.md` §10.

## 5. Pendientes

- Sustituir los 3 placeholders "Foto real aquí" de la sección 05 El taller por fotos reales.
- Confirmar tarifas/requisitos vigentes del IMPI antes de publicar la guía (es informativa).
- Revisar textos de las demos con el usuario.
- **Publicar:** `python empaquetar_web.py` → subir `EL_DIABLO_WEB.zip` al VPS y verificar.
  El envío al VPS es manual (SSH desde la PC falla con las llaves actuales; se usa la consola VNC root
  con enlaces temporales de `litterbox.catbox.moe`). Ver `EL_DIABLO_WEB\LEEME.md`.
- Decidir si `concepto/` y `index.html.bak` se conservan o se borran.

## 6. Reglas que no se tocan

- Solo se trabaja en `EL_DIABLO_WEB`. No tocar `Nomina_2026.docx`, `sync.conf`, `.aws\credentials`,
  Drakkar Store ni Nginx por defecto. No publicar sin autorización.
- El logo nunca va sobre naranja, fotos ni degradados; la máscara nunca sola.
- El naranja no es color de texto pequeño sobre claro (usar `#9E3111`).
- Cero degradados en el sitio.
- Cero emoji como icono; iconos SVG de trazo 1.5.
- Antes de escribir CSS: leer `DESIGN.md`, `design-tokens.json` y `tokens.css`.
