import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTag from '../components/SectionTag'
import FaqItem from '../components/FaqItem'
import ContactDetail from '../components/ContactDetail'
import FadeIn from '../components/FadeIn'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'
import { faqItems } from '../data/faq'

type FormState = 'idle' | 'loading' | 'success'

interface FormErrors {
  name?: string
  phone?: string
  email?: string
}

export default function Contact() {
  const { t } = useLanguage()
  const [formState, setFormState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {}
    const name = data.get('name') as string
    const phone = data.get('phone') as string
    const email = data.get('email') as string

    if (!name || name.trim().length < 2) errs.name = t('contact.form.errorName')
    if (!phone || phone.trim().length < 8) errs.phone = t('contact.form.errorPhone')
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = t('contact.form.errorEmail')
    return errs
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs = validate(data)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      setTouched({ name: true, phone: true, email: true })
      return
    }
    setFormState('loading')
    setTimeout(() => {
      setFormState('success')
      setTimeout(() => { setFormState('idle'); setErrors({}); setTouched({}) }, 3500)
    }, 1500)
  }

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const quickCards = [
    {
      icon: '📞',
      title: t('contact.quick.call'),
      desc: t('contact.quick.callDesc'),
      links: [
        { label: '+359 88 892 2959', href: 'tel:+359888922959' },
        { label: '+359 88 248 3029', href: 'tel:+359882483029' },
        { label: '+359 87 766 7831', href: 'tel:+359877667831' },
      ],
    },
    {
      icon: '✉️',
      title: t('contact.quick.email'),
      desc: t('contact.quick.emailDesc'),
      links: [
        { label: 'solars75@abv.bg', href: 'mailto:solars75@abv.bg' },
        { label: '1997solars.75@gmail.com', href: 'mailto:1997solars.75@gmail.com' },
      ],
    },
    {
      icon: '📍',
      title: t('contact.quick.visit'),
      desc: t('contact.quick.visitDesc'),
      links: [
        { label: 'ул. „Одрин" 3, Бургас', href: 'https://maps.google.com/?q=Одрин+3+Бургас' },
      ],
    },
  ]

  const serviceOptions = [
    t('contact.form.services.winterGarden'),
    t('contact.form.services.pergola'),
    t('contact.form.services.pvc'),
    t('contact.form.services.aluminum'),
    t('contact.form.services.frameless'),
    t('contact.form.services.door'),
    t('contact.form.services.sunProtection'),
    t('contact.form.services.shutters'),
    t('contact.form.services.shower'),
    t('contact.form.services.mosquito'),
    t('contact.form.services.other'),
  ]

  const inputClass = (field: keyof FormErrors) =>
    `w-full px-4 py-3 border-[1.5px] rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-gold/10 ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:border-red-400'
        : 'border-gray-200 focus:border-gold'
    }`

  return (
    <>
      <SEO titleKey="nav.contact" descriptionKey="contact.hero.subtitle" />

      <PageHero
        title={t('contact.hero.title')}
        subtitle={t('contact.hero.subtitle')}
        crumbs={[{ label: t('common.home'), to: '/' }, { label: t('nav.contact') }]}
      />

      {/* ── QUICK CARDS ── */}
      <section className="py-16 bg-off-white" aria-label="Contact options">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickCards.map((card, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 text-center hover:shadow-md hover:-translate-y-1 hover:border-gold/20 transition-all duration-300">
                  <div
                    className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-2xl mx-auto mb-5"
                    aria-hidden="true"
                  >
                    {card.icon}
                  </div>
                  <h3 className="text-navy font-semibold mb-2">{card.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{card.desc}</p>
                  <div className="space-y-1.5">
                    {card.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="block text-gold-dark font-semibold text-sm hover:text-navy transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTACT ── */}
      <section className="py-20 bg-white" aria-label="Contact information and form">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <FadeIn>
            <SectionTag>{t('contact.info.tag')}</SectionTag>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              {t('contact.info.title')}
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-10">{t('contact.info.subtitle')}</p>

            <div className="space-y-6 mb-10">
              <ContactDetail Icon={Phone} label={t('contact.info.phones')}>
                <a href="tel:+359888922959" className="block hover:text-gold transition-colors">+359 88 892 2959</a>
                <a href="tel:+359882483029" className="block hover:text-gold transition-colors">+359 88 248 3029</a>
                <a href="tel:+359877667831" className="block hover:text-gold transition-colors">+359 87 766 7831</a>
              </ContactDetail>
              <ContactDetail Icon={Mail} label={t('contact.info.email')}>
                <a href="mailto:solars75@abv.bg" className="block hover:text-gold transition-colors">solars75@abv.bg</a>
                <a href="mailto:1997solars.75@gmail.com" className="block hover:text-gold transition-colors">1997solars.75@gmail.com</a>
              </ContactDetail>
              <ContactDetail Icon={MapPin} label={t('contact.info.address')}>
                {t('contact.map.address')}
              </ContactDetail>
              <ContactDetail Icon={Clock} label={t('contact.info.hours')}>
                {t('contact.info.hoursMon')}<br />
                {t('contact.info.hoursSat')}<br />
                {t('contact.info.hoursSun')}
              </ContactDetail>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {t('contact.info.followUs')}
              </p>
              <div className="flex gap-2.5">
                {[
                  { Icon: Facebook, label: 'Facebook' },
                  { Icon: Instagram, label: 'Instagram' },
                  { Icon: Youtube, label: 'YouTube' },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center text-white hover:bg-gold hover:text-navy transition-all"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                ))}
                <a
                  href="https://wa.me/359888922959"
                  aria-label="WhatsApp"
                  className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center hover:bg-[#25D366] transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="white" width={17} height={17} aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={150}>
            <div className="bg-white rounded-3xl p-10 shadow-card border border-gray-100">
              <h3 className="text-xl font-bold text-navy mb-1.5">{t('contact.form.title')}</h3>
              <p className="text-gray-500 text-sm mb-8">{t('contact.form.subtitle')}</p>

              <form onSubmit={handleSubmit} noValidate aria-label={t('contact.form.title')}>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wider">
                      {t('contact.form.name')} *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      onBlur={() => handleBlur('name')}
                      aria-required="true"
                      aria-invalid={touched.name && !!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="Иван Иванов"
                      className={inputClass('name')}
                    />
                    {touched.name && errors.name && (
                      <p id="name-error" role="alert" className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wider">
                      {t('contact.form.phone')} *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      onBlur={() => handleBlur('phone')}
                      aria-required="true"
                      aria-invalid={touched.phone && !!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="+359 88 ..."
                      className={inputClass('phone')}
                    />
                    {touched.phone && errors.phone && (
                      <p id="phone-error" role="alert" className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wider">
                    {t('contact.form.email')}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    onBlur={() => handleBlur('email')}
                    aria-invalid={touched.email && !!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="ivan@example.com"
                    className={inputClass('email')}
                  />
                  {touched.email && errors.email && (
                    <p id="email-error" role="alert" className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Service */}
                <div className="mb-4">
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wider">
                    {t('contact.form.service')}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    className="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all bg-white"
                  >
                    <option value="">{t('contact.form.selectService')}</option>
                    {serviceOptions.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wider">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder={t('contact.form.messagePlaceholder')}
                    className="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'loading' || formState === 'success'}
                  aria-live="polite"
                  className={`w-full py-4 rounded-lg font-semibold text-sm transition-all ${
                    formState === 'success'
                      ? 'bg-green-500 text-white'
                      : formState === 'loading'
                      ? 'bg-gold/70 text-navy cursor-not-allowed'
                      : 'bg-gold text-navy hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-gold'
                  }`}
                >
                  {formState === 'success'
                    ? `✓ ${t('contact.form.success')}`
                    : formState === 'loading'
                    ? t('contact.form.sending')
                    : t('contact.form.send')}
                </button>

                <p className="text-center text-xs text-gray-400 mt-4">
                  🔒 {t('contact.form.privacy')}
                </p>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="pb-16 bg-white" aria-label="Location map">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-gray-100 rounded-3xl h-72 flex items-center justify-center border border-gray-200">
            <div className="text-center">
              <div className="text-5xl mb-4" aria-hidden="true">🗺️</div>
              <p className="font-semibold text-navy mb-1">Солар-75, Бургас</p>
              <p className="text-gray-500 text-sm mb-4">{t('contact.map.address')}</p>
              <a
                href="https://maps.google.com/?q=ул.+Одрин+3,+Северна+промишлена+зона,+Бургас"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-navy text-navy text-sm font-semibold rounded-lg hover:bg-navy hover:text-white transition-all"
              >
                {t('contact.map.openInMaps')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-off-white" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionTag>{t('contact.faq.tag')}</SectionTag>
            <h2 id="faq-heading" className="text-3xl font-bold text-navy mb-4">
              {t('contact.faq.title').split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-gold">{t('contact.faq.title').split(' ').slice(-1)[0]}</span>
            </h2>
            <p className="text-gray-500 text-base">{t('contact.faq.subtitle')}</p>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <FadeIn key={i} delay={i * 60}>
                <FaqItem item={item} defaultOpen={i === 0} panelId={`faq-panel-${i}`} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
