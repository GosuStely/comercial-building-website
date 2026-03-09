import { useLanguage } from '../contexts/LanguageContext'

/** Visually hidden skip-navigation link – appears on keyboard focus */
export default function SkipLink() {
  const { t } = useLanguage()
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-gold focus:text-navy focus:font-semibold focus:rounded-lg focus:shadow-lg focus:outline-none"
    >
      {t('common.skip')}
    </a>
  )
}
