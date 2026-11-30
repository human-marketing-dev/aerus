import type { InicioContent } from '@/content/pages/inicio'



// Sección "Por qué volar con Aerus" del home. Contenido: Sanity → Inicio → Secciones,
// salvo los datos destacados, que viven en content/pages/inicio.ts (no se editan en Sanity).
// En ellos, {exclusivos} se reemplaza por el número de destinos exclusivos
// (destinos del mapa sin Viva), calculado desde la Red de rutas.
type Stat = InicioContent['experiencia']['stats'][number]
export default function Experiencia({ t, stats, exclusivos }: { t: InicioContent['experiencia']; stats: Stat[]; exclusivos: number }) {
  const fill = (s?: string | null) => (s ?? '').replaceAll('{exclusivos}', String(exclusivos))
  return (
    <section className="experiencia" id="experiencia">
      <div className="exp-photo">
        <img src={t.foto.src} alt={t.foto.alt} style={t.foto.position ? { objectPosition: t.foto.position } : undefined}/>
        <div className="exp-photo-caption">
          <span className="exp-model">{t.modelo}</span>
          <span className="exp-reg">{t.caption}</span>
        </div>
      </div>

      <div className="exp-content">
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h2 className="section-headline exp-headline">
            {t.linea1}<br/>
            {t.linea2}<br/>
            {t.linea3}<em>{t.acento}</em>
          </h2>
        </div>

        <div className="exp-stats">
          {stats.map((s, i) => (
            <div key={i} className="exp-stat">
              <div className="exp-big">
                {s.pre && <span className="exp-unit">{fill(s.pre)}</span>}
                {fill(s.num)}<span className="exp-unit">{fill(s.unit)}</span>
              </div>
              {s.label && <div className="exp-label">{fill(s.label)}</div>}
              <div className="exp-sub">{fill(s.sub)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
