import { Link, useParams, Navigate } from 'react-router-dom'
import { CheckCircle, ArrowLeft, Phone, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { catalogItems } from '../../data/catalog'
import FadeIn from '../../components/FadeIn'
import SEO from '../../components/SEO'
import SectionTag from '../../components/SectionTag'

export default function CatalogCategory() {
  const { id } = useParams<{ id: string }>()
  const { language, t } = useLanguage()

  const item = catalogItems.find((c) => c.id === id)

  // Redirect to catalog if product not found
  if (!item) return <Navigate to="/catalog" replace />

  const related = catalogItems.filter(
    (c) => c.id !== item.id && c.category === item.category
  ).slice(0, 3)

  const title = item.title[language]
  const description = item.description[language]
  const longDescription = item.longDescription?.[language] ?? description

  return (
    <>
      <SEO titleKey="" descriptionKey="" />

      {/* ── HERO ── */}
      <section
        className="relative pt-32 pb-20 flex items-center justify-center min-h-[40vh]"
        style={{ background: item.gradient }}
        aria-label={title}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-navy/60" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-white/50 text-sm mb-6">
            <Link to="/" className="hover:text-white transition-colors">{t('common.home')}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/catalog" className="hover:text-white transition-colors">{t('nav.catalog')}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-white/80">{title}</span>
          </nav>

          <div className="text-6xl mb-5" aria-hidden="true">{item.icon}</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{title}</h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">{description}</p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left: long description */}
          <FadeIn className="lg:col-span-2">
            <SectionTag>{t('catalog.features')}</SectionTag>
            <h2 className="text-3xl font-bold text-navy mb-6 mt-2">{title}</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-10">{longDescription}</p>

            {/* Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-off-white border border-gray-100">
                  <CheckCircle size={18} className="text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-navy">{feat[language]}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right: sidebar */}
          <FadeIn delay={120}>
            {/* Benefits card */}
            {item.benefits && item.benefits.length > 0 && (
              <div className="bg-navy rounded-2xl p-7 mb-6 text-white">
                <SectionTag light>{t('catalog.benefits')}</SectionTag>
                <ul className="mt-4 space-y-3" role="list">
                  {item.benefits.map((ben, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-white/80">
                      <span className="text-gold mt-0.5" aria-hidden="true">✓</span>
                      {ben[language]}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA card */}
            <div className="bg-off-white rounded-2xl p-7 border border-gray-100">
              <h3 className="text-lg font-bold text-navy mb-2">{t('common.requestQuote')}</h3>
              <p className="text-sm text-gray-500 mb-5">{t('home.cta.subtitle')}</p>
              <Link
                to="/contact"
                className="block w-full text-center px-5 py-3.5 bg-gold text-navy font-semibold text-sm rounded-lg hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-gold mb-3"
              >
                {t('common.requestQuote')}
              </Link>
              <a
                href="tel:+359888922959"
                className="flex items-center justify-center gap-2 w-full text-center px-5 py-3 border-2 border-navy text-navy font-semibold text-sm rounded-lg hover:bg-navy hover:text-white transition-all"
              >
                <Phone size={15} aria-hidden="true" />
                {t('common.callNow')}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── GALLERY PLACEHOLDER ── */}
      <section className="py-16 bg-off-white" aria-label={t('catalog.gallery')}>
        <div className="max-w-6xl mx-auto px-6">
          <SectionTag>{t('catalog.gallery')}</SectionTag>
          <h2 className="text-2xl font-bold text-navy mt-2 mb-8">{title}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4" role="list" aria-label="Photo gallery">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden aspect-square flex items-center justify-center text-4xl border border-gray-200"
                style={{ background: item.gradient }}
                role="listitem"
                aria-label={`${title} – photo ${i + 1}`}
              >
                <span aria-hidden="true">{item.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED PRODUCTS ── */}
      {related.length > 0 && (
        <section className="py-16 bg-white" aria-label={t('catalog.related')}>
          <div className="max-w-6xl mx-auto px-6">
            <SectionTag>{t('catalog.related')}</SectionTag>
            <h2 className="text-2xl font-bold text-navy mt-2 mb-8">{t('catalog.related')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel, i) => (
                <FadeIn key={rel.id} delay={i * 80}>
                  <Link
                    to={`/catalog/${rel.id}`}
                    className="group block rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    aria-label={rel.title[language]}
                  >
                    <div
                      className="h-36 flex items-center justify-center text-4xl"
                      style={{ background: rel.gradient }}
                      aria-hidden="true"
                    >
                      {rel.icon}
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-navy mb-1 group-hover:text-gold transition-colors">
                        {rel.title[language]}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{rel.description[language]}</p>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BACK + CTA ── */}
      <section className="py-16 bg-off-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t('common.backToCatalog')}
          </Link>
          <div className="bg-navy rounded-3xl p-10 mt-4">
            <h2 className="text-2xl font-bold text-white mb-3">{t('catalog.cta.title')}</h2>
            <p className="text-white/70 text-sm mb-6">{t('catalog.cta.subtitle')}</p>
            <Link
              to="/contact"
              className="inline-block px-8 py-3.5 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-gold"
            >
              {t('common.freeConsultation')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
