import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Newsletter from '@/components/Newsletter'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/icons'
import { isLang, lp } from '@/lib/i18n'
import { getPage } from '@/lib/content'
import { seoMetadata } from '@/lib/seo'
import defaults from '@/content/pages/mro-capacidades'
import Arrow from '@/components/Arrow'

const PATH = '/mro/capacidades/'

// Textos genéricos de interfaz (no se editan en Sanity)
const UI = {
  es: { breadcrumbLabel: 'Ruta de navegación', home: 'Inicio', mro: 'MRO' },
  en: { breadcrumbLabel: 'Breadcrumb', home: 'Home', mro: 'MRO' },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/mro/capacidades'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = await getPage('paginaMroCapacidades', lang, defaults)
  return seoMetadata(t.seo, lang, PATH)
}

export default async function CapacidadesPage({ params }: PageProps<'/[lang]/mro/capacidades'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = await getPage('paginaMroCapacidades', lang, defaults)
  const ui = UI[lang]

  return (
    <>
      <Nav lang={lang} />
      <main>
        <section className="mro-hero">
          <div className="container mro-hero-inner">
            <nav className="destino-breadcrumb" aria-label={ui.breadcrumbLabel}>
              <Link href={lp(lang, '/')}>{ui.home}</Link>
              <span aria-hidden="true"> › </span>
              <Link href={lp(lang, '/mro/')}>{ui.mro}</Link>
              <span aria-hidden="true"> › </span>
              <span aria-current="page">{t.crumb}</span>
            </nav>
            <div className="eyebrow" style={{ color: 'var(--aerus-spring-green)' }}>{t.eyebrow}</div>
            <h1 className="section-headline" style={{ color: 'var(--aerus-white)' }}>
              {t.titlePre}<span className="accent">{t.titleAccent}</span>
            </h1>
            <p className="section-intro" style={{ color: 'rgba(255,255,255,0.65)' }}>
              {t.intro}
            </p>
          </div>
        </section>

        <section className="mro-body">
          <div className="container">
            <div className="docs-layout">

              <div>
                {/* Certificaciones */}
                <div className="docs-section" style={{ paddingBottom: 36, marginBottom: 36 }}>
                  <div className="docs-section-header">
                    <div className="docs-section-icon">
                      <Icon name="shield" size={20} stroke={1.5} />
                    </div>
                    <div>
                      <p className="docs-subtitulo">{t.certSubtitle}</p>
                      <h2 className="docs-h2">{t.certTitle}</h2>
                    </div>
                  </div>
                  <div className="mro-cert-list">
                    {t.certificaciones.map((c) => (
                      <div key={c.nombre} className="mro-cert-item">
                        <p className="mro-cert-nombre">{c.nombre}</p>
                        <p className="mro-cert-desc">{c.descripcion}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aeronaves admitidas */}
                <div className="docs-section" style={{ paddingBottom: 36, marginBottom: 36 }}>
                  <div className="docs-section-header">
                    <div className="docs-section-icon">
                      <Icon name="plane" size={20} stroke={1.5} />
                    </div>
                    <div>
                      <p className="docs-subtitulo">{t.aeronavesSubtitle}</p>
                      <h2 className="docs-h2">{t.aeronavesTitle}</h2>
                    </div>
                  </div>
                  <ul className="docs-list">
                    {t.aeronaves.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                  <div className="docs-callout" style={{ marginTop: 16 }}>
                    <span className="docs-callout-icon" aria-hidden="true">⚑</span>
                    <p>{t.aeronavesCallout}</p>
                  </div>
                </div>

                {/* Alcance */}
                <div>
                  <div className="docs-section-header" style={{ marginBottom: 24 }}>
                    <div className="docs-section-icon">
                      <Icon name="check" size={20} stroke={1.5} />
                    </div>
                    <div>
                      <p className="docs-subtitulo">{t.alcanceSubtitle}</p>
                      <h2 className="docs-h2">{t.alcanceTitle}</h2>
                    </div>
                  </div>
                  <dl className="destino-faq">
                    {t.alcance.map((item) => (
                      <div key={item.titulo} className="destino-faq-item">
                        <dt className="destino-faq-q">{item.titulo}</dt>
                        <dd className="destino-faq-a">{item.descripcion}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="docs-sidebar">
                <div className="docs-sidebar-card">
                  <p className="docs-sidebar-card-title">{t.otrosTitle}</p>
                  <ul className="docs-related-list">
                    {t.otros.map((o) => (
                      <li key={o.href}>
                        <Link href={lp(lang, o.href)} className="docs-related-link">
                          <span>{o.label}</span>
                          <Arrow className="docs-related-arr"/>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mro-cta-sidebar">
                  <p className="mro-cta-sidebar-titulo">{t.ctaTitle}</p>
                  <p className="mro-cta-sidebar-desc">{t.ctaDesc}</p>
                  <Link href={lp(lang, t.ctaHref)} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    {t.ctaButton}
                  </Link>
                </div>
              </aside>

            </div>
          </div>
        </section>
      </main>
      <Newsletter lang={lang} />
      <Footer lang={lang} />
    </>
  )
}
