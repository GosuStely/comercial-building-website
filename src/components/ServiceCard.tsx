import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../types'
import { useLanguage } from '../contexts/LanguageContext'

interface Props {
  service: Service
  delay?: number
}

export default function ServiceCard({ service, delay = 0 }: Props) {
  const { language, t } = useLanguage()

  return (
    <Link
      to={`/catalog/${service.id}`}
      style={{ animationDelay: `${delay}ms` }}
      className="group bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-card hover:-translate-y-2 transition-all duration-300 relative overflow-hidden block"
      aria-label={service.title[language]}
    >
      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />

      <div
        className="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:bg-gold transition-all duration-300"
        aria-hidden="true"
      >
        {service.icon}
      </div>

      <h3 className="text-navy font-semibold text-[0.97rem] mb-2.5 leading-snug">
        {service.title[language]}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description[language]}</p>

      <span
        className="inline-flex items-center gap-1.5 text-gold-dark font-semibold text-sm group-hover:gap-3 transition-all duration-200"
        aria-hidden="true"
      >
        {t('common.learnMore')} <ArrowRight size={14} />
      </span>
    </Link>
  )
}
