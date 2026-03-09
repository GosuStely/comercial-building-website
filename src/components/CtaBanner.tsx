import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'

interface Props {
  title: string
  subtitle: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryHref?: string
}

export default function CtaBanner({
  title,
  subtitle,
  primaryLabel = 'Изпрати запитване',
  primaryTo = '/contact',
  secondaryLabel = '+359 88 892 2959',
  secondaryHref = 'tel:+359888922959',
}: Props) {
  return (
    <section
      className="py-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #1A2E45 100%)' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 50%, rgba(232,160,32,0.09) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(255,255,255,0.02) 0%, transparent 50%)',
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{title}</h2>
          <p className="text-white/65 text-base">{subtitle}</p>
        </div>
        <div className="flex gap-3 flex-shrink-0 flex-wrap">
          <Link
            to={primaryTo}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-gold text-sm"
          >
            <Mail size={16} /> {primaryLabel}
          </Link>
          <a
            href={secondaryHref}
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white transition-all text-sm"
          >
            <Phone size={16} /> {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
