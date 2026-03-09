import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import type { CatalogItem } from '../types'
import { useLanguage } from '../contexts/LanguageContext'

interface Props {
  item: CatalogItem
}

export default function CatalogCard({ item }: Props) {
  const { language, t } = useLanguage()
  const title = item.title[language]

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-card hover:-translate-y-2 transition-all duration-300">
      {/* Image */}
      <Link
        to={`/catalog/${item.id}`}
        className="block h-52 flex items-center justify-center text-5xl relative"
        style={{ background: item.gradient }}
        aria-label={`${title} – ${t('common.learnMore')}`}
        tabIndex={0}
      >
        <span className="relative z-10" aria-hidden="true">{item.icon}</span>
        <div className="absolute inset-0 bg-navy/20" aria-hidden="true" />
      </Link>

      {/* Body */}
      <div className="p-7">
        <h3 className="text-navy font-semibold text-lg mb-2.5 leading-snug">
          <Link to={`/catalog/${item.id}`} className="hover:text-gold transition-colors">
            {title}
          </Link>
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{item.description[language]}</p>

        <ul className="space-y-2 mb-6" role="list">
          {item.features.map((f, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
              <Check size={14} className="text-gold flex-shrink-0" strokeWidth={2.5} aria-hidden="true" />
              {f[language]}
            </li>
          ))}
        </ul>

        <Link
          to={`/catalog/${item.id}`}
          className="flex items-center justify-center w-full py-3 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-gold text-sm"
        >
          {t('common.requestQuote')}
        </Link>
      </div>
    </article>
  )
}
