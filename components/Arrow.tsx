// Flecha única del sitio: botones, enlaces "ver más", listas de enlaces y rutas (A → B).
// Siempre el mismo trazo y tamaño (20×12, 1.5px); toma el color del texto (currentColor).
// Estilos en globals.css → .arrow. No dibujar flechas con CSS, con "→" ni con otros íconos.

type Dir = 'right' | 'left' | 'up-right'

export default function Arrow({ dir = 'right', className }: { dir?: Dir; className?: string }) {
  const cls = ['arrow', dir !== 'right' && `arrow--${dir}`, className].filter(Boolean).join(' ')
  return (
    <svg
      className={cls} width="20" height="12" viewBox="0 0 20 12"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false"
    >
      <path d="M1 6h17.5M13.5 1l5 5-5 5"/>
    </svg>
  )
}

/** Quita la flecha escrita al final de un texto de contenido ("Ver ruta →"), para dibujar <Arrow/>. */
export function sinFlecha(texto: string) {
  return texto.replace(/\s*[→›»]\s*$/, '')
}
