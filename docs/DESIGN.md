# Sistema de diseno — El Diablo de Riosucio · Publicidad con Inteligencia

## 1. De que va
Taller de publicidad digital e impresa. Tesis visual: **editorial de taller sobre papel**.
Papel casi blanco, tinta negra, un solo acento naranja y tipografia de cartel (Barlow).
Todo se siente impreso y armado a mano, no renderizado. **Cero degradados, cero blur, cero brillos.**
La pagina predomina en blanco: las secciones alternan entre papel y blanco, y la tinta se reserva
para el texto, la base del logo y el cierre del pie.

## 2. Paleta
| Rol | Token | Hex | Uso |
|---|---|---|---|
| Tinta | `--ink-900` | `#0A0908` | Texto, base del logo, pie de pagina, banda de aviso |
| Papel | `--paper-50` | `#FBF8F2` | Superficie base de la pagina |
| Blanco alto | `--surface-raised` | `#FFFDF8` | Secciones y tarjetas elevadas |
| Papel hundido | `--paper-100` | `#F4EFE6` | Bloques alternos (demos, taller, FAQ) |
| Acento | `--accent-500` | `#E25328` | Solo relleno: cintillo, boton, ticker, subrayado, foco |
| Acento texto | `--accent-700` | `#9E3111` | Texto naranja sobre claro (6.3:1) |
| Acento sobre tinta | `--accent-300` | `#F08A66` | Texto naranja sobre negro (8:1) |

Reglas duras:
- El acento ocupa maximo 8% de cualquier vista. El naranja **nunca** es color de texto pequeno sobre claro.
- El logo nunca va sobre naranja, fotos ni degradados. Solo negro sobre papel, blanco sobre tinta.
- Contraste minimo AA: 4.5:1 en cuerpo, 3:1 en texto grande y bordes de foco.

## 3. Tipografia
- Display: **Barlow** (300/400/600/800). Titulos en caja baja —no mayusculas— con **contraste de pesos**:
  la parte larga en 400 y la frase clave en 800. Ese contraste es la firma de los titulos.
- Cuerpo/UI: **Montserrat** (400/500/600/700). Interlinea 1.65.
- Etiquetas y numerales: **Montserrat 700** en mayusculas, tracking `0.14em`, 12px.
- Escala fija, sin valores fuera de `--size-*`. Ningun titulo lleva mas de una frase acentuada.
- Medida de lectura maxima 62ch. Parrafos alineados a la izquierda, nunca centrados (salvo una linea corta de hero).
- Aire obligatorio: entre titulo y su descripcion, minimo `--space-8` (32px).

## 4. Espacio y forma
- Todo en multiplos de 8. Los 4px solo para ajustes opticos dentro de un componente.
- Radios chicos: 2/4/6px. `--radius-full` solo en el cintillo, los chips y el boton flotante.
- Separacion entre secciones: `--space-24` (96px) en escritorio, `--space-16` en movil.
- Cada seccion cambia de superficie respecto a sus vecinas. Nunca dos del mismo tono pegadas.
- Sombras: solo `--shadow-offset` (solida, tipo sello) o `--shadow-hairline`. Prohibida la sombra difusa grande.

## 5. Layout
- Grilla de 12 columnas, `--layout-max: 1200px`, gutter 24.
- Asimetria obligatoria: al menos una seccion por pagina rompe la grilla. Aqui: la tarjeta destacada
  de Servicios ocupa el ancho completo, los pasos del Proceso alternan altura y las polaroids se inclinan.
- Numeracion editorial visible (`01 / Servicios`, `N° 01`) en mono de etiqueta, alineada a la izquierda.

## 6. Motion
| Caso | Duracion | Curva |
|---|---|---|
| Hover de boton, subrayado | `--dur-fast` | `--ease-out` |
| Cambio de estado, acordeon | `--dur-base` | `--ease-out` |
| Panel, tarjeta de demo | `--dur-slow` | `--ease-out` |
| Salida de cualquier cosa | 20% mas rapida que su entrada | `--ease-in-out` |
| Ticker de servicios | 48s lineal | `--ease-linear` |
| Telon de la demo de boda | `--dur-curtain` | `--ease-in-out` |

- Hover: maximo 3px de desplazamiento o cambio de color. Nada de escalar.
- Todo respeta `prefers-reduced-motion` (cubierto en `tokens.css` y en las animaciones de escena).

## 7. Componentes
- Boton primario: fondo `--accent-500`, texto `--ink-900`, borde `2.5px solid var(--ink-900)`, `--shadow-offset-sm`.
  Hover: se desplaza 2px y la sombra cae a 0.
- Boton secundario: fondo transparente, borde `2.5px solid var(--ink-900)`.
- Cintillo (chip): pildora `--accent-500`, texto tinta, punto tinta a la izquierda. Es la "franja naranja" de la marca.
- Tarjeta: superficie clara, borde de tinta o hairline, sombra de sello. Nunca tarjeta dentro de tarjeta.
- Etiqueta de seccion: mono, `--text-faint`, con una regla naranja de 26px a la izquierda.
- Foco visible siempre: `outline: 3px solid var(--focus); outline-offset: 3px`.

## 8. Copy
Voz: directa, de taller, con picardia. Tuteo. Frases cortas.
- Si: "sin letras chiquitas", "se ve y te hacen vender", "Le movemos?", "lo que sale del taller", "a tu gusto".
- Prohibido: potenciar, soluciones integrales, llevar al siguiente nivel, experiencia unica, transformar tu marca, "descubre el poder de".
- La inteligencia artificial se nombra como **herramienta con criterio humano**, nunca como atajo ni como disculpa.
- Cero emoji como icono. Iconos en SVG de trazo 1.5px, tamano 20-30.
- Los numeros se dicen con numeros: "3 demos", "1 s", "$289".

## 9. Prohibiciones absolutas
1. Fondo con degradado (incluye luces radiales y degradados de texto).
2. Parrafo centrado.
3. Grid de 3 tarjetas identicas.
4. Hero centrado con dos botones.
5. Blur / glassmorphism.
6. `box-shadow` difusa grande.
7. Emoji como icono.
8. Valores de color, tamano o spacing fuera de tokens.
9. Animacion de entrada en cada seccion a la vez.
10. Placeholders `FOTO AQUI` en produccion.

## 10. Excepciones documentadas
El detector `impeccable` marca estos puntos a proposito. Se conservan por decision de marca del cliente:
- **Fondo papel** (`#FBF8F2`): es el color de marca, no un beige de reflejo. Se queda.
- **Montserrat** como fuente de cuerpo: pedida explicitamente por el cliente.
- **Cintillo de 4 lineas** (2 de servicios + 2 de SEO) y **telon de la boda**: movimiento de marca pedido
  (`prefers-reduced-motion` los detiene).
- **Sellos / badges "EL ADN de tu MARCA"**: graficos de la casa en estilo chrome + neon. Usan `gradient-text`
  (`background-clip:text`) de forma deliberada como acabado metalico, nunca como texto de contenido;
  sombra oscura offset de sello; destello `f0714a` de neon. El `nested-cards` que reporta el detector
  corresponde al sello (badge decorativo) dentro de una tarjeta y a la tarjeta del manual: es un badge,
  no un anidamiento de tarjetas de contenido.
- Los botones primarios son **fijos** ("Contáctanos" / "Platicame de tu proyecto"); el segundo de cada
  bloque es contextual (Señalizaciones, Ver el evento, Probar la demo, etc.).
