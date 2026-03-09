import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface Crumb {
  label: string
  to?: string
}

interface Props {
  title: string
  subtitle: string
  crumbs: Crumb[]
}

export default function PageHero({ title, subtitle, crumbs }: Props) {
  return (
    <section
      className="relative pt-40 pb-20 text-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #1A2E45 100%)' }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(232,160,32,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center justify-center gap-2 mb-5">
          {crumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <ChevronRight size={14} className="text-white/30" />}
              {crumb.to ? (
                <Link to={crumb.to} className="text-white/50 text-sm hover:text-gold transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold text-sm font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
        <p className="text-white/60 text-lg max-w-xl mx-auto leading-relaxed">{subtitle}</p>
      </div>
    </section>
  )
}
