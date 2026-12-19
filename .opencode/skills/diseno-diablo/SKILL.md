---
name: diseno-diablo
description: Sistema visual de El Diablo de Riosucio. Usalo para cualquier pagina, seccion, componente, demo de invitacion, landing de negocio o pieza de marca de este proyecto.
---

# Skill: diseno de El Diablo de Riosucio

Cuando actives esta skill, carga `DESIGN.md` y `design-tokens.json` y trabaja asi.

## Paso 1 — Lectura del encargo
Clasifica la pieza: invitacion (XV / boda / infantil), sitio de negocio, landing, manual de marca, senalizacion, o pieza de taller. Cada una tiene densidad distinta:
- Invitacion: narrativa, por capas, mucho aire, telon de apertura, ritmo lento.
- Sitio de negocio: denso, escaneable, beneficio primero, prueba social, CTA cada dos bloques.
- Manual de marca: sobrio, casi de catalogo, fichas tecnicas, cero ornamento.

## Paso 2 — Brief
4-6 colores con rol, 1-2 tipografias, concepto de layout, que se rompe de la grilla, donde va el unico acento.
Espera aprobacion.

## Paso 3 — Construccion
- Una seccion por turno.
- Reutiliza componentes existentes antes de crear uno nuevo.
- Todo semantico: `section`, `h2`, `ul`, `figure`. Un `h1` por pagina.
- Estados de foco visibles en cada interactivo.
- `alt` real en cada imagen.

## Paso 4 — Verificacion
`npm run shots -- <archivo>`, revisa 1440 y 390, corrige. Luego `npm run audit`.
Reporta: que corregiste, que quedo pendiente, que decisiones tomaste y por que.

## Errores frecuentes que debes evitar aqui
- Meter naranja en tres elementos seguidos.
- Poner el logo sobre naranja.
- Centrar los parrafos del hero.
- Animar todas las secciones al cargar.
- Usar Fraunces en cuerpo de texto.
- Repetir la misma tarjeta tres veces con distinto texto.