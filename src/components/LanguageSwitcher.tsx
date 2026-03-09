import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import type { Language } from '../types'

const options: { value: Language; label: string; flag: string }[] = [
  { value: 'bg', label: 'BG', flag: '🇧🇬' },
  { value: 'en', label: 'EN', flag: '🇬🇧' },
  { value: 'de', label: 'DE', flag: '🇩🇪' },
]

interface Props {
  /** Pass `light` for use on dark backgrounds (navbar) */
  light?: boolean
}

export default function LanguageSwitcher({ light = false }: Props) {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const current = options.find((o) => o.value === language) ?? options[0]

  // Close on outside click or Escape key
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  const textColor = light ? 'text-white/80 hover:text-white' : 'text-navy hover:text-gold-dark'
  const dropdownBg = 'bg-navy'

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.switchLanguage')}
        className={`flex items-center gap-1.5 text-sm font-semibold px-2.5 py-1.5 rounded-lg transition-all duration-200 ${textColor} hover:bg-white/8`}
      >
        <span aria-hidden="true">{current.flag}</span>
        <span>{current.label}</span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('nav.switchLanguage')}
          className={`absolute right-0 top-full mt-1.5 ${dropdownBg} rounded-xl shadow-xl overflow-hidden z-50 min-w-[100px] border border-white/10`}
        >
          {options.map((opt) => (
            <li key={opt.value} role="option" aria-selected={opt.value === language}>
              <button
                onClick={() => { setLanguage(opt.value); setOpen(false) }}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors ${
                  opt.value === language
                    ? 'bg-gold/20 text-gold'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span aria-hidden="true">{opt.flag}</span>
                <span>{opt.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
