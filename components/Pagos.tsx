import Image from 'next/image'
import Link from 'next/link'
import { Icon } from './icons'
import { lp, type Lang } from '@/lib/i18n'
import { getPage, type Img } from '@/lib/content'
import { ajustarLogo, type LogoFit } from '@/lib/logos'
import inicio from '@/content/pages/inicio'
import Arrow, { sinFlecha } from '@/components/Arrow'

// Sección "Métodos de pago" (home y Experiencia). Contenido: Sanity → Inicio → Métodos de pago.
// Lee su contenido por su cuenta para poder usarse en cualquier página.

type Marca = { nombre: string; logo: Img; fit: LogoFit }

// Cada logo se recorta (sin margen transparente) y se dimensiona según su proporción para que
// todos se vean del mismo tamaño; el ancho del recuadro es el del logo (ver lib/logos.ts).
function LogoTiles({ marcas, hidden }: { marcas: Marca[]; hidden?: boolean }) {
  return (
    <div style={{ display: 'contents' }} aria-hidden={hidden || undefined}>
      {marcas.map(b => (
        <div
          key={b.nombre}
          className="pagos-logo-tile"
          title={hidden ? undefined : b.nombre}
          style={{ '--pago-w': `${b.fit.width}px`, '--pago-h': `${b.fit.height}px` } as React.CSSProperties}
        >
          <Image
            src={b.fit.src}
            alt={hidden ? '' : b.logo.alt || b.nombre}
            width={b.fit.width * 2}
            height={b.fit.height * 2}
          />
        </div>
      ))}
    </div>
  )
}

export default async function Pagos({ lang }: { lang: Lang }) {
  const { pagos } = await getPage('paginaInicio', lang, inicio)
  const t = {
    ...pagos,
    grupos: await Promise.all(pagos.grupos.map(async g => ({
      ...g,
      marcas: await Promise.all(g.marcas.map(async m => ({ ...m, fit: await ajustarLogo(m.logo.src) }))),
    }))),
  }
  return (
    <section className="pagos section-pad">
      <div className="container inner">
        <div className="header">
          <div>
            <div className="eyebrow">{t.eyebrow}</div>
            <h2 className="section-headline" style={{ color: '#fff' }}>
              {t.titulo}<em style={{ fontStyle: 'italic' }}>{t.tituloAcento}</em>
            </h2>
          </div>
        </div>

        <div className="pagos-rows">
          {t.grupos.map((g, i) => (
            <div key={g.titulo}>
              <div className="pagos-row-head">
                <h3 className="pagos-row-title"><Icon name={g.icono} size={14}/> {g.titulo}</h3>
                <p className="pagos-row-sub">{g.sub}</p>
              </div>
              {/* Los carruseles alternan dirección */}
              <div className={`pagos-marquee${i % 2 ? ' pagos-marquee--reverse' : ''}`}>
                {/* La lista va duplicada para que el loop sea continuo; la copia se oculta a lectores de pantalla */}
                <div
                  className="pagos-track"
                  style={{ '--pagos-dur': `${g.marcas.length * 3}s` } as React.CSSProperties}
                >
                  <LogoTiles marcas={g.marcas}/>
                  <LogoTiles marcas={g.marcas} hidden/>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="footer-row">
          <div className="secure">
            <Icon name="lock" size={14}/>
            {t.seguro}
          </div>
          <div>
            {t.problema}{' '}
            <Link href={lp(lang, t.soporteHref)} style={{ color: 'var(--aerus-spring-green)', textDecoration: 'underline' }}>
              {sinFlecha(t.soporte)} <Arrow/>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
