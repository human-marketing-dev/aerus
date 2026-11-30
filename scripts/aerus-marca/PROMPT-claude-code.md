# Aerus · alinear elementos gráficos con el manual de marca

El sistema de diseño del sitio se queda como está (paleta, Space Grotesk, botones `.btn`, retícula, componentes). Solo hay que corregir los elementos gráficos que no coinciden con el Manual de Identidad oficial de Aerus. Es un ajuste acotado: no rediseñes, no refactorices y no toques nada que no esté en esta lista.

Trabaja en dos fases. **Fase 1: solo inventario y plan; no edites nada.** Espera mi aprobación antes de pasar a la Fase 2.

## Archivos que te paso (carpeta `aerus-marca/`)

| Archivo | Qué es |
| --- | --- |
| `logo/logo-lockup.svg` | Logotipo en versión positiva (wordmark Deep Forest + símbolo Spring Green), sacado como vector del manual. Para fondos claros. |
| `texturas/textura-precise.svg` | Textura **Precise**: retícula de cruces. Reconstruida a partir del manual (p. 35). |
| `texturas/textura-vital-filas.webp` | Textura **Vital**: líneas que rotan fila por fila con grosor creciente. |
| `texturas/textura-vital-curva.webp` | Textura **Vital**, variante en curva. |
| `texturas/textura-vital-radial.webp` | Textura **Vital**, variante radial (líneas que convergen al centro). |
| `texturas/textura-connective-a.webp` | Textura **Connective**: diagonales que engrosan de izquierda a derecha. |
| `texturas/textura-connective-b.webp` | Textura **Connective**, variante. |

Las texturas son líneas Spring Green (`#AEF821`) con fondo transparente, para ponerlas sobre Deep Forest (`--aerus-deep-forest`).

## Cambios

1. **Sustituir las texturas inventadas.** `texture-precise.svg` (cuadrícula), `texture-vital.svg` (guiones) y `texture-connective.svg` (chevrones) no son de la marca. Busca dónde se usan (hoy: panel de Tarifas y fondo de Pagos → precise; columna de texto del Mapa → vital; fondo de Espera → connective) y cámbialas por las oficiales:
   - precise → `textura-precise.svg`
   - vital → `textura-vital-filas.webp`
   - connective → `textura-connective-a.webp`

   Copia los archivos nuevos a la misma carpeta de `public/` donde viven las texturas actuales. Mantén la misma opacidad, posición y tamaño que tiene hoy cada textura en su módulo, salvo que la nueva no se lea bien; si es así, dímelo en el plan con tu propuesta. Las líneas nunca van en negro: si alguna regla les pone color negro o `#000`, cámbialo a Spring Green o Deep Forest según el fondo. Cuando ya nada use los SVG viejos, bórralos.

2. **Agregar la versión positiva del logotipo.** Copia `logo-lockup.svg` junto a `logo-lockup-inverse.svg`. No la pongas en ninguna página todavía; solo déjala disponible. Si encuentras algún lugar con fondo claro donde hoy se fuerza la versión inversa, enlístalo en el plan, sin cambiarlo.

3. **Retirar las marcas "×" de las esquinas** en Destinos directos (inicio) y Boletín. Borra el markup y el CSS que solo existe para ellas.

4. **Unificar el texto en contorno** (estilo Expressive del manual: una sola línea sólida, uniforme y legible). Hoy son unas 7 reglas con `-webkit-text-stroke` y grosor y color distintos (banner de marca, boletín ×2, nombre de tarifa, footer). Crea una sola clase, por ejemplo `.text-outline`, con un grosor base y una variante para fondo oscuro. En el plan dime qué grosor propones y qué módulos cambiarían visiblemente.

5. **Peso 600.** El manual solo contempla Light, Regular, Medium y Bold. Enlista dónde se usa `font-weight: 600` y propón 500 o 700 para cada caso. No lo cambies sin que lo apruebe.

## No tocar

- Paleta, tokens, tipografía (se queda Space Grotesk), botones, espaciados, breakpoints.
- Degradados sobre foto, naranja Viva, contenido de Sanity.
- Cualquier refactor de los que menciona el documento del sistema de diseño (heroes, tarjetas, tokens sin usar). Eso no entra en este ajuste.

## Fase 1 · lo que espero de vuelta

- Lista de archivos y líneas donde se usa cada textura vieja, cada marca "×", cada regla de contorno y cada `font-weight: 600`.
- Qué vas a cambiar en cada lugar y qué se va a ver distinto.
- Dudas, si las hay.

Después de mi OK, haz la Fase 2 en un solo commit con mensaje claro y resume qué cambió.
