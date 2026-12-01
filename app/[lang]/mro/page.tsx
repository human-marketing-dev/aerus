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
import defaults from '@/content/pages/mro'
import Arrow from '@/components/Arrow'

const PATH = '/mro/'

export async function generateMetadata({ params }: PageProps<'/[lang]/mro'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = await getPage('paginaMro', lang, defaults)
  return seoMetadata(t.seo, lang, PATH)
}

export default async function MroPage({ params }: PageProps<'/[lang]/mro'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = await getPage('paginaMro', lang, defaults)

  return (
    <>
      <Nav lang={lang} />
      <main>
        <section className="mro-hero page-hero">
          <div className="container mro-hero-inner">
            <div className="eyebrow eyebrow--verde">{t.eyebrow}</div>
            <h1 className="section-headline">
              {t.titlePre}<span className="accent">{t.titleAccent}</span>
            </h1>
            <p className="section-intro">
              {t.intro}
            </p>
          </div>
        </section>

        <section className="mro-servicios-section section-pad">
          <div className="container">
            <div className="mro-servicios-grid">
              {t.servicios.map((s) => (
                <Link key={s.href} href={lp(lang, s.href)} className="mro-servicio-card card card-item card-hover">
                  <div className="mro-servicio-icon icon-box card-icon">
                    <Icon name={s.icono} size={22} stroke={1.5} />
                  </div>
                  <p className="mro-servicio-titulo card-title">{s.titulo}</p>
                  <p className="mro-servicio-desc card-desc">{s.descripcion}</p>
                  <span className="mro-servicio-arr card-link" aria-hidden="true">
                    {t.verMas} <Arrow/>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mro-creds-strip">
          <div className="container mro-creds-inner">
            <span className="mro-creds-label">{t.credsLabel}</span>
            <div className="mro-creds-list">
              {t.creds.map((c) => (
                <span key={c} className="mro-cred-item">{`✦ ${c}`}</span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Newsletter lang={lang} />
      <Footer lang={lang} />
    </>
  )
}
