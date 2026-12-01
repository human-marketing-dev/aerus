import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Newsletter from '@/components/Newsletter'
import Pagos from '@/components/Pagos'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/icons'
import { isLang, lp } from '@/lib/i18n'
import { getPage } from '@/lib/content'
import { seoMetadata } from '@/lib/seo'
import defaults from '@/content/pages/experiencia'
import Arrow from '@/components/Arrow'

const PATH = '/experiencia/'

export async function generateMetadata({ params }: PageProps<'/[lang]/experiencia'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = await getPage('paginaExperiencia', lang, defaults)
  return seoMetadata(t.seo, lang, PATH)
}

export default async function ExperienciaPage({ params }: PageProps<'/[lang]/experiencia'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = await getPage('paginaExperiencia', lang, defaults)

  return (
    <>
      <Nav lang={lang} />
      <main>
        <section className="exp-hero page-hero">
          <div className="container exp-hero-inner">
            <div className="eyebrow eyebrow--verde">{t.heroEyebrow}</div>
            <h1 className="section-headline">
              {t.heroTitlePre}<span className="accent">{t.heroTitleAccent}</span>{t.heroTitlePost}
            </h1>
            <p className="section-intro">
              {t.heroIntro}
            </p>
          </div>
        </section>

        <section className="exp-servicios-section section-pad">
          <div className="container">
            <div className="exp-servicios-grid">
              {t.servicios.map((s) => (
                <Link key={s.href} href={lp(lang, s.href)} className="exp-servicio-card card card-item card-hover">
                  <div className="exp-servicio-icon icon-box card-icon">
                    <Icon name={s.icono} size={22} stroke={1.5} />
                  </div>
                  <p className="exp-servicio-titulo card-title">{s.titulo}</p>
                  <p className="exp-servicio-desc card-desc">{s.descripcion}</p>
                  <span className="exp-servicio-arr card-link" aria-hidden="true">
                    {t.conocerMas} <Arrow/>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Procesos eficientes ── */}
        <section className="exp-procesos-section section-pad">
          <div className="container">
            <div className="exp-procesos-header">
              <div className="eyebrow eyebrow--verde">{t.procesosEyebrow}</div>
              <h2 className="section-headline" style={{ color: 'var(--aerus-white)' }}>
                {t.procesosTitle}<em>{t.procesosTitleEm}</em>
              </h2>
            </div>
            <div className="exp-procesos-pasos-grid">
              {t.pasos.map((p) => (
                <div key={p.num} className="exp-paso">
                  <span className="exp-paso-num">{p.num}</span>
                  <p className="exp-paso-titulo">{p.titulo}</p>
                  <p className="exp-paso-desc">{p.desc}</p>
                </div>
              ))}
            </div>
            <div className="exp-procesos-cta">
              <Link href={lp(lang, t.procesosCtaHref)} className="btn btn-on-dark">
                {t.procesosCta} <Arrow/>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Servicios adicionales ── */}
        <section className="exp-adicionales-section section-pad">
          <div className="container">
            <div className="exp-adicionales-header">
              <div className="eyebrow">{t.adicionalesEyebrow}</div>
              <h2 className="section-headline">{t.adicionalesTitle}</h2>
            </div>
            <div className="exp-adicionales-grid">
              {t.serviciosAdicionales.map((s) => (
                <Link key={s.href} href={lp(lang, s.href)} className="exp-adicional-card card card-item card-hover">
                  <div className="exp-adicional-icon icon-box card-icon">
                    <Icon name={s.icono} size={20} stroke={1.5} />
                  </div>
                  <p className="exp-adicional-titulo card-title">{s.titulo}</p>
                  <p className="exp-adicional-desc card-desc">{s.desc}</p>
                  <span className="exp-adicional-arr card-link">
                    {t.saberMas} <Arrow/>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Métodos de pago ── */}
        <Pagos lang={lang} />

      </main>
      <Newsletter lang={lang} />
      <Footer lang={lang} />
    </>
  )
}
