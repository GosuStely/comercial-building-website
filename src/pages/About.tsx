import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTag from '../components/SectionTag'
import CtaBanner from '../components/CtaBanner'
import FadeIn from '../components/FadeIn'
import Counter from '../components/Counter'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'

const values = [
  { icon: '🤝', bg: 'Честност', en: 'Honesty', de: 'Ehrlichkeit', descBg: 'Прозрачни условия и ясно ценообразуване без скрити такси.', descEn: 'Transparent conditions and clear pricing without hidden fees.', descDe: 'Transparente Bedingungen und klare Preisgestaltung ohne versteckte Gebühren.' },
  { icon: '🎯', bg: 'Клиентска ориентация', en: 'Client Focus', de: 'Kundenorientierung', descBg: 'Всяко решение е персонализирано спрямо вашите нужди.', descEn: 'Every solution is personalized to your specific needs.', descDe: 'Jede Lösung ist auf Ihre spezifischen Bedürfnisse zugeschnitten.' },
  { icon: '🏆', bg: 'Качество', en: 'Quality', de: 'Qualität', descBg: 'Работим само с проверени материали и водещи производители.', descEn: 'We work only with proven materials and leading manufacturers.', descDe: 'Wir arbeiten nur mit bewährten Materialien und führenden Herstellern.' },
  { icon: '💡', bg: 'Иновации', en: 'Innovation', de: 'Innovation', descBg: 'Непрекъснато следим и внедряваме новите технологии в бранша.', descEn: 'We continuously monitor and implement new technologies in the industry.', descDe: 'Wir überwachen und implementieren kontinuierlich neue Technologien der Branche.' },
]

const stats = [
  { value: 28, suffix: '+', labelKey: 'common.years', animated: true },
  { value: 3000, suffix: '+', labelBg: 'Реализирани проекта', labelEn: 'Completed projects', labelDe: 'Abgeschlossene Projekte', animated: true },
  { value: 8, suffix: '', labelKey: 'common.serviceTypes', animated: true },
  { display: '⭐ 5.0', labelKey: 'common.avgRating', animated: false },
]

const advantages = [
  { icon: '🏭', bgTitle: 'Собствено производство', enTitle: 'Own Manufacturing', deTitle: 'Eigene Produktion', bgDesc: 'Произвеждаме сами – без посредници, без забавяния. Контролираме качеството на всеки етап.', enDesc: 'We manufacture ourselves – no intermediaries, no delays. We control quality at every stage.', deDesc: 'Wir produzieren selbst – keine Zwischenhändler, keine Verzögerungen. Wir kontrollieren die Qualität in jeder Phase.' },
  { icon: '🎯', bgTitle: 'Индивидуален подход', enTitle: 'Individual Approach', deTitle: 'Individueller Ansatz', bgDesc: 'Всеки проект е уникален. Персонализирани решения, съобразени с вашите нужди и бюджет.', enDesc: 'Every project is unique. Personalized solutions tailored to your needs and budget.', deDesc: 'Jedes Projekt ist einzigartig. Personalisierte Lösungen, die auf Ihre Bedürfnisse und Ihr Budget abgestimmt sind.' },
  { icon: '🔧', bgTitle: 'Доживотна поддръжка', enTitle: 'Lifetime Support', deTitle: 'Lebenslanger Support', bgDesc: 'Оставаме на ваше разположение за сервиз и поддръжка за целия живот на продуктите.', enDesc: 'We remain at your disposal for service and maintenance for the entire lifetime of the products.', deDesc: 'Wir stehen Ihnen für Service und Wartung während der gesamten Lebensdauer der Produkte zur Verfügung.' },
  { icon: '⏱️', bgTitle: 'Спазване на срокове', enTitle: 'On-Time Delivery', deTitle: 'Termintreue', bgDesc: 'Ценим вашето време. Работим по ясно договорени срокове и ги спазваме.', enDesc: 'We value your time. We work to clearly agreed deadlines and adhere to them.', deDesc: 'Wir schätzen Ihre Zeit. Wir arbeiten nach klar vereinbarten Terminen und halten diese ein.' },
  { icon: '🇧🇬', bgTitle: 'Локална компания', enTitle: 'Local Company', deTitle: 'Lokales Unternehmen', bgDesc: 'Базирани в Бургас, работим бързо и ефективно в целия регион и страна.', enDesc: 'Based in Burgas, we work quickly and efficiently throughout the region and country.', deDesc: 'Mit Sitz in Burgas arbeiten wir schnell und effizient in der gesamten Region und im Land.' },
  { icon: '⭐', bgTitle: 'Доказано качество', enTitle: 'Proven Quality', deTitle: 'Bewährte Qualität', bgDesc: 'Над 3000 успешно завършени проекта, 28 години опит и стотици 5-звездни отзива.', enDesc: 'Over 3,000 successfully completed projects, 28 years of experience and hundreds of 5-star reviews.', deDesc: 'Über 3.000 erfolgreich abgeschlossene Projekte, 28 Jahre Erfahrung und Hunderte von 5-Sterne-Bewertungen.' },
]

export default function About() {
  const { t, language } = useLanguage()

  return (
    <>
      <SEO titleKey="nav.about" descriptionKey="about.hero.subtitle" />

      <PageHero
        title={t('about.hero.title')}
        subtitle={t('about.hero.subtitle')}
        crumbs={[{ label: t('common.home'), to: '/' }, { label: t('nav.about') }]}
      />

      {/* ── INTRO ── */}
      <section className="py-24 bg-white" aria-labelledby="about-intro-heading">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual */}
          <div className="relative">
            <div
              className="rounded-3xl h-[420px] flex items-center justify-center text-8xl"
              style={{ background: 'linear-gradient(135deg, #0D1B2A, #243B55)' }}
              aria-hidden="true"
            >
              🏭
            </div>
            <div className="absolute -bottom-5 -right-5 bg-gold rounded-2xl px-7 py-5 text-center shadow-gold-lg">
              <div className="text-4xl font-extrabold text-navy leading-none">1997</div>
              <div className="text-navy/70 text-xs font-semibold mt-1">{t('about.intro.foundedYear')}</div>
            </div>
          </div>

          {/* Text */}
          <FadeIn>
            <SectionTag>{t('about.intro.tag')}</SectionTag>
            <h2 id="about-intro-heading" className="text-3xl md:text-4xl font-bold text-navy mb-5">
              {t('about.intro.title').split('28')[0]}<span className="text-gold">28 {language === 'bg' ? 'години' : language === 'de' ? 'Jahre' : 'years'}</span>{t('about.intro.title').split('28')[1]}
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-4">{t('about.intro.p1')}</p>
            <p className="text-gray-500 text-base leading-relaxed mb-4">{t('about.intro.p2')}</p>
            <p className="text-gray-500 text-base leading-relaxed mb-8">{t('about.intro.p3')}</p>

            <div className="grid grid-cols-2 gap-4">
              {values.map((v) => {
                const title = language === 'de' ? v.de : language === 'en' ? v.en : v.bg
                const desc = language === 'de' ? v.descDe : language === 'en' ? v.descEn : v.descBg
                return (
                  <div key={v.bg} className="bg-off-white rounded-xl p-5 border border-gray-100">
                    <div className="text-xl mb-2" aria-hidden="true">{v.icon}</div>
                    <h4 className="text-navy font-semibold text-sm mb-1">{title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                )
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section
        className="py-20 text-center"
        style={{ background: '#0D1B2A' }}
        aria-labelledby="mission-heading"
      >
        <div className="max-w-3xl mx-auto px-6">
          <SectionTag light>{t('about.mission.tag')}</SectionTag>
          <h2 id="mission-heading" className="text-3xl md:text-4xl font-bold text-white mb-5">
            {t('about.mission.title')}
          </h2>
          <p className="text-white/60 text-base leading-relaxed mb-8">{t('about.mission.text')}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-all text-sm"
            >
              {t('common.viewServices')} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-sm"
            >
              {t('about.mission.connect')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── ADVANTAGES ── */}
      <section className="py-24 bg-off-white" aria-labelledby="advantages-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionTag>{t('about.advantages.tag')}</SectionTag>
            <h2 id="advantages-heading" className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {t('about.advantages.title').split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-gold">{t('about.advantages.title').split(' ').slice(-1)[0]}</span>
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-base">{t('about.advantages.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, i) => {
              const title = language === 'de' ? adv.deTitle : language === 'en' ? adv.enTitle : adv.bgTitle
              const desc = language === 'de' ? adv.deDesc : language === 'en' ? adv.enDesc : adv.bgDesc
              return (
                <FadeIn key={i} delay={i * 70}>
                  <div className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                    <div className="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-2xl mb-5" aria-hidden="true">
                      {adv.icon}
                    </div>
                    <h3 className="text-navy font-semibold text-[0.97rem] mb-2">{title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20" style={{ background: '#0D1B2A' }} aria-labelledby="stats-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionTag light>{t('about.stats.tag')}</SectionTag>
            <h2 id="stats-heading" className="text-3xl font-bold text-white">
              {t('about.stats.title').split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-gold">{t('about.stats.title').split(' ').slice(-1)[0]}</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5" role="list" aria-label="Statistics">
            {stats.map((s, i) => {
              const label = 'labelKey' in s && s.labelKey
                ? t(s.labelKey)
                : language === 'de'
                ? (s as { labelDe?: string }).labelDe ?? ''
                : language === 'en'
                ? (s as { labelEn?: string }).labelEn ?? ''
                : (s as { labelBg?: string }).labelBg ?? ''
              return (
                <FadeIn key={i} delay={i * 80}>
                  <div role="listitem" className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-gold/10 hover:border-gold/30 transition-all">
                    <div className="text-4xl font-extrabold text-gold leading-none mb-2">
                      {s.animated && 'value' in s ? (
                        <Counter target={s.value as number} suffix={s.suffix} />
                      ) : (
                        s.display ?? `${(s as { value?: number }).value}${(s as { suffix?: string }).suffix ?? ''}`
                      )}
                    </div>
                    <div className="text-white/55 text-sm">{label}</div>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title={t('about.cta.title')}
        subtitle={t('about.cta.subtitle')}
      />
    </>
  )
}
