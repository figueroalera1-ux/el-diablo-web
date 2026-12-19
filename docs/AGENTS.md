# Reglas del proyecto — El Diablo de Riosucio

## Lectura obligatoria
Antes de escribir HTML, CSS o JS: lee `docs/DESIGN.md`, `docs/design-tokens.json` y `docs/tokens.css`.
Los tokens viven al inicio de `css/estilos.css`; el sitio los carga con esa sola hoja. No inventes ningun valor.

## Flujo obligatorio (no negociable)
1. Escribe un brief de 6 lineas: 4-6 colores con rol, 1-2 tipografias, concepto de layout, que se rompe de la grilla.
2. Espera mi OK. No escribas codigo antes.
3. Trabaja una seccion a la vez.
4. Tras cada seccion: `cd tools && npm run shots -- ../index.html` y revisa las capturas de 1440 y 390 en `.shots/`. Corrige lo que veas antes de seguir.
5. Al terminar: `cd tools && npm run audit` y resuelve cada hallazgo.
6. Nunca "construye el sitio completo" de un tiro.

## Reglas duras
- Solo tokens. Cero hex, px sueltos, ni `font-family` literales.
- Prohibido: degradados de fondo, parrafos centrados, grid de 3 tarjetas iguales, hero centrado con dos botones, blur, sombras difusas, emoji como icono.
- Espacio en multiplos de 8. Medida de lectura maxima 62ch.
- Contraste AA. El naranja `#E25328` no se usa como texto bajo 24px.
- Toda animacion respeta `prefers-reduced-motion`.
- Iconos: SVG inline, `stroke-width: 1.5`, 20 o 24px, `currentColor`.
- Copy: tuteo, frases cortas, sin "potenciar / soluciones integrales / siguiente nivel".
- Antes de dar algo por terminado: hay algun placeholder visible? Algun emoji de icono? Algun texto centrado?
- No toques el contenido de las demos de invitacion salvo que te lo pida.

## Comandos
- `cd tools && npm run shots -- ../index.html` — capturas 1440/390 en `.shots/` (raíz del proyecto)
- `cd tools && npm run audit` — detector determinista de violaciones
- `cd tools && npx impeccable detect ..` — mismo detector, salida legible