import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const navRoutes = [
  { to: '/', key: 'nav.home' },
  { to: '/catalog', key: 'nav.catalog' },
  { to: '/about', key: 'nav.about' },
  { to: '/blog', key: 'nav.blog' },
  { to: '/contact', key: 'nav.contact' },
]

const serviceLinks = [
  { id: 'winter-gardens', key: 'bg' as const, label: 'Зимни Градини' },
  { id: 'pergolas', key: 'bg' as const, label: 'Пергули и Покриви' },
  { id: 'pvc', key: 'bg' as const, label: 'PVC Дограма' },
  { id: 'aluminum', key: 'bg' as const, label: 'Алуминиева Дограма' },
  { id: 'frameless', key: 'bg' as const, label: 'Безпрофилни Системи' },
  { id: 'shutters', key: 'bg' as const, label: 'Ролетни Щори' },
  { id: 'shower', key: 'bg' as const, label: 'Душ Кабини' },
  { id: 'mosquito', key: 'bg' as const, label: 'Комарници' },
]

const socials = [
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-navy text-white pt-20 pb-0" aria-label="Footer">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5" aria-label="Солар-75 – Начало">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center text-xl flex-shrink-0" aria-hidden="true">☀️</div>
              <div>
                <div className="text-white font-extrabold text-lg leading-none">Солар-75</div>
                <div className="text-white/40 text-[0.65rem] uppercase tracking-widest">{t('footer.founded')}</div>
              </div>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed mb-6">{t('footer.description')}</p>
            <div className="flex gap-2 flex-wrap">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/8 rounded-lg flex items-center justify-center text-white/60 hover:bg-gold hover:text-navy transition-all"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
              {/* WhatsApp */}
              <a
                href="https://wa.me/359888922959"
                aria-label="WhatsApp"
                className="w-9 h-9 bg-white/8 rounded-lg flex items-center justify-center text-white/60 hover:bg-[#25D366] hover:text-white transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16} aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <h4 className="text-white text-xs uppercase tracking-widest font-semibold mb-5">{t('footer.navigation')}</h4>
            <ul className="space-y-2.5">
              {navRoutes.map((route) => (
                <li key={route.to}>
                  <Link
                    to={route.to}
                    className="text-white/50 text-sm hover:text-gold transition-colors hover:pl-1 duration-200"
                  >
                    {t(route.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services navigation">
            <h4 className="text-white text-xs uppercase tracking-widest font-semibold mb-5">{t('footer.services')}</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/catalog/${s.id}`}
                    className="text-white/50 text-sm hover:text-gold transition-colors hover:pl-1 duration-200"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className="not-italic">
            <h4 className="text-white text-xs uppercase tracking-widest font-semibold mb-5">{t('footer.contacts')}</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-white/55 text-sm leading-relaxed">
                  {t('contact.map.address')}
                </span>
              </div>
              <div className="flex gap-3">
                <Phone size={16} className="text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="text-white/55 text-sm space-y-1">
                  <a href="tel:+359888922959" className="block hover:text-gold transition-colors">+359 88 892 2959</a>
                  <a href="tel:+359882483029" className="block hover:text-gold transition-colors">+359 88 248 3029</a>
                  <a href="tel:+359877667831" className="block hover:text-gold transition-colors">+359 87 766 7831</a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail size={16} className="text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="text-white/55 text-sm space-y-1">
                  <a href="mailto:solars75@abv.bg" className="block hover:text-gold transition-colors">solars75@abv.bg</a>
                  <a href="mailto:1997solars.75@gmail.com" className="block hover:text-gold transition-colors">1997solars.75@gmail.com</a>
                </div>
              </div>
            </div>
          </address>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-xs">{t('footer.copyright')}</p>
          <div className="flex gap-6">
            <a href="#" className="text-white/35 text-xs hover:text-gold transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="text-white/35 text-xs hover:text-gold transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
