import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { useNavbarScroll } from '../helpers/useScrollTop'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

const navRoutes = [
  { to: '/', key: 'nav.home' },
  { to: '/catalog', key: 'nav.catalog' },
  { to: '/about', key: 'nav.about' },
  { to: '/blog', key: 'nav.blog' },
  { to: '/contact', key: 'nav.contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useNavbarScroll(50)
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const isHome = pathname === '/'
  const isTransparent = isHome && !scrolled

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'py-5'
            : 'py-3 bg-navy backdrop-blur-xl shadow-[0_2px_24px_rgba(0,0,0,0.45)] border-b border-white/8'
        }`}
        style={{ backgroundColor: isTransparent ? 'transparent' : undefined }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" aria-label="Солар-75 – Начало">
            <div
              className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center text-xl flex-shrink-0"
              aria-hidden="true"
            >
              ☀️
            </div>
            <div className="flex flex-col gap-[3px]">
              <span className="text-white font-extrabold text-[1.15rem] tracking-tight leading-none">
                Солар-75
              </span>
              <span className="text-gold/70 text-[0.6rem] uppercase tracking-[0.18em] font-medium leading-none">
                {t('footer.founded')}
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label={t('nav.home')} className="hidden md:flex items-center gap-1">
            {navRoutes.map((route) => (
              <NavLink
                key={route.to}
                to={route.to}
                end={route.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/12'
                      : isTransparent
                      ? 'text-white/80 hover:text-white hover:bg-white/10'
                      : 'text-white hover:text-gold hover:bg-white/8'
                  }`
                }
              >
                {t(route.key)}
              </NavLink>
            ))}
          </nav>

          {/* Desktop right actions */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher light />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-navy text-sm font-semibold rounded-lg hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-gold"
            >
              <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
              {t('nav.connect')}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-white p-1"
            aria-label={t('nav.openMenu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={26} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile nav overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[999] bg-navy flex flex-col items-center justify-center gap-2"
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-white w-11 h-11 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label={t('nav.closeMenu')}
          >
            <X size={22} aria-hidden="true" />
          </button>

          <nav aria-label="Mobile navigation">
            {navRoutes.map((route) => (
              <NavLink
                key={route.to}
                to={route.to}
                end={route.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block text-2xl font-semibold px-10 py-4 rounded-xl transition-all duration-200 ${
                    isActive ? 'text-gold bg-white/5' : 'text-white hover:text-gold hover:bg-white/5'
                  }`
                }
              >
                {t(route.key)}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col items-center gap-3">
            <a
              href="tel:+359888922959"
              className="flex items-center gap-2 px-8 py-3.5 bg-gold text-navy font-semibold rounded-lg text-lg"
            >
              <Phone size={18} aria-hidden="true" /> +359 88 892 2959
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </>
  )
}
