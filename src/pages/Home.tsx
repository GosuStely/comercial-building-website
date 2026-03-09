import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import SectionTag from '../components/SectionTag'
import ServiceCard from '../components/ServiceCard'
import ProcessCard from '../components/ProcessCard'
import TestimonialCard from '../components/TestimonialCard'
import BlogCard from '../components/BlogCard'
import CtaBanner from '../components/CtaBanner'
import TrustBar from '../components/TrustBar'
import FadeIn from '../components/FadeIn'
import Counter from '../components/Counter'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'
import { services, processSteps, trustItems, heroStats, whyFeatures } from '../data/services'
import { testimonials } from '../data/testimonials'
import { blogPosts } from '../data/blog'

export default function Home() {
  const { t, language } = useLanguage()

  return (
    <>
      <SEO titleKey="nav.home" descriptionKey="home.hero.subtitle" />

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #1A2E45 60%, #1a3a5c 100%)' }}
        aria-label="Hero"
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
          aria-hidden="true"
        />
        {/* Glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, rgba(232,160,32,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(36,59,85,0.5) 0%, transparent 40%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24 w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 bg-gold/15 border border-gold/35 text-gold px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-7"
              role="text"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" aria-hidden="true" />
              {t('home.hero.badge')}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold text-white leading-[1.15] mb-6">
              {t('home.hero.title').split(',')[0]},{' '}
              <em className="text-gold not-italic">{t('home.hero.title').split(',')[1]?.trim() ?? ''}</em>
            </h1>

            <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-[520px]">
              {t('home.hero.subtitle')}
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-7 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-gold text-base"
              >
                {t('common.viewCatalog')} <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 border-2 border-white/35 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white transition-all text-base"
              >
                <Phone size={18} aria-hidden="true" /> {t('common.freeConsultation')}
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-10 pt-10 border-t border-white/10" role="list" aria-label="Key figures">
              {heroStats.map((stat) => (
                <div key={stat.label} role="listitem">
                  <div className="text-[2rem] font-extrabold text-gold leading-none mb-1">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white/55 text-xs">{t(`common.${stat.label === 'Години опит' ? 'years' : stat.label === 'Доволни клиенти' ? 'clients' : 'serviceTypes'}`)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right – hero card */}
          <div className="hidden lg:flex justify-center" aria-hidden="true">
            <div className="relative w-full max-w-[440px]">
              {/* Main card */}
              <div className="bg-white/6 backdrop-blur-xl border border-white/12 rounded-3xl p-10">
                <div className="flex items-start justify-between mb-7">
                  <div className="w-14 h-14 bg-gold rounded-xl flex items-center justify-center text-2xl">🏠</div>
                  <div className="bg-green-500/15 text-green-400 border border-green-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold">
                    ✓ {t('home.hero.cardBadge')}
                  </div>
                </div>
                <div className="text-white font-bold text-xl mb-1.5">{t('home.hero.cardTitle')}</div>
                <div className="text-white/45 text-sm mb-7">{t('home.hero.cardSub')}</div>
                <div className="grid grid-cols-2 gap-3">
                  {services.slice(0, 6).map((service) => (
                    <div
                      key={service.id}
                      className="bg-white/5 border border-white/8 rounded-lg p-3.5 flex items-center gap-2.5"
                    >
                      <span className="text-lg">{service.icon}</span>
                      <span className="text-white/75 text-xs font-medium">{service.title[language]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Float 1 */}
              <div className="absolute -top-5 -right-7 bg-white rounded-xl px-4 py-3 shadow-card flex items-center gap-3 animate-float-slow">
                <span className="text-2xl">⭐</span>
                <div>
                  <div className="text-navy font-bold text-sm">5.0 / 5.0</div>
                  <div className="text-gray-400 text-xs">{t('home.hero.floatRatingSub')}</div>
                </div>
              </div>

              {/* Float 2 */}
              <div className="absolute -bottom-5 -left-7 bg-white rounded-xl px-4 py-3 shadow-card flex items-center gap-3 animate-float-fast">
                <span className="text-2xl">🛡️</span>
                <div>
                  <div className="text-navy font-bold text-sm">{t('home.hero.floatWarranty')}</div>
                  <div className="text-gray-400 text-xs">{t('home.hero.floatWarrantySub')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <TrustBar items={trustItems} />

      {/* ── SERVICES ── */}
      <section className="py-24 bg-off-white" aria-labelledby="services-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionTag>{t('home.services.tag')}</SectionTag>
            <h2 id="services-heading" className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {t('home.services.title').split(' ').slice(0, -2).join(' ')}{' '}
              <span className="text-gold">{t('home.services.title').split(' ').slice(-2).join(' ')}</span>
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base">{t('home.services.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <FadeIn key={service.id} delay={i * 60}>
                <ServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-24 bg-white" aria-labelledby="process-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionTag>{t('home.process.tag')}</SectionTag>
            <h2 id="process-heading" className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {t('home.process.title')}
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base">{t('home.process.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 80}>
                <ProcessCard step={step} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-24" style={{ background: '#0D1B2A' }} aria-labelledby="whyus-heading">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div>
            <SectionTag light>{t('home.whyUs.tag')}</SectionTag>
            <h2 id="whyus-heading" className="text-3xl md:text-4xl font-bold text-white mb-5">
              {t('home.whyUs.title').split(' ').slice(0, -1).join(' ')}{' '}
              <em className="text-gold not-italic">{t('home.whyUs.title').split(' ').slice(-1)[0]}</em>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10">{t('home.whyUs.subtitle')}</p>
            <div className="space-y-6">
              {whyFeatures.map((f, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 min-w-12 bg-gold/10 border border-gold/25 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      aria-hidden="true"
                    >
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1.5 text-sm">{f.title[language]}</h4>
                      <p className="text-white/55 text-sm leading-relaxed">{f.desc[language]}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-5" role="list" aria-label="Company statistics">
            {[
              { value: 28, suffix: '+', labelKey: 'common.years', animated: true, offset: false },
              { value: 3000, suffix: '+', labelKey: 'common.clients', animated: true, offset: true },
              { value: 0, suffix: '', labelKey: 'common.commitment', animated: false, display: '100%', offset: false },
              { value: 0, suffix: '', labelKey: 'common.avgRating', animated: false, display: '⭐ 5.0', offset: true },
            ].map((stat, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div
                  role="listitem"
                  className={`bg-white/5 border border-white/10 rounded-2xl p-7 text-center hover:bg-gold/10 hover:border-gold/30 transition-all ${
                    stat.offset ? 'mt-8' : ''
                  }`}
                >
                  <div className="text-4xl font-extrabold text-gold leading-none mb-2">
                    {stat.animated ? (
                      <Counter target={stat.value} suffix={stat.suffix} />
                    ) : (
                      stat.display
                    )}
                  </div>
                  <div className="text-white/60 text-xs">{t(stat.labelKey)}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-gray-50" aria-labelledby="testimonials-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionTag>{t('home.testimonials.tag')}</SectionTag>
            <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {t('home.testimonials.title').split(' ').slice(0, -2).join(' ')}{' '}
              <span className="text-gold">{t('home.testimonials.title').split(' ').slice(-2).join(' ')}</span>
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base">{t('home.testimonials.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <FadeIn key={testimonial.id} delay={i * 80}>
                <TestimonialCard testimonial={testimonial} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ── */}
      <section className="py-24 bg-white" aria-labelledby="blog-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionTag>{t('home.blog.tag')}</SectionTag>
            <h2 id="blog-heading" className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {t('home.blog.title').split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-gold">{t('home.blog.title').split(' ').slice(-1)[0]}</span>
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base">{t('home.blog.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {blogPosts.slice(0, 3).map((post, i) => (
              <FadeIn key={post.id} delay={i * 100}>
                <BlogCard post={post} />
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-navy text-navy font-semibold rounded-lg hover:bg-navy hover:text-white transition-all text-sm"
            >
              {t('common.viewAllArticles')} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CtaBanner
        title={t('home.cta.title')}
        subtitle={t('home.cta.subtitle')}
      />
    </>
  )
}
