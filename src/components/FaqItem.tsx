import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import type { FaqItem as FaqItemType } from '../types'
import { useLanguage } from '../contexts/LanguageContext'

interface Props {
  item: FaqItemType
  defaultOpen?: boolean
  panelId?: string
}

export default function FaqItem({ item, defaultOpen = false, panelId }: Props) {
  const [open, setOpen] = useState(defaultOpen)
  const { language } = useLanguage()
  const id = panelId ?? `faq-${item.question.en.slice(0, 12).replace(/\W/g, '-')}`

  return (
    <div className="bg-off-white rounded-xl border border-gray-100 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-navy text-sm leading-snug">{item.question[language]}</span>
        <span className="flex-shrink-0 text-gold" aria-hidden="true">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <div id={id} role="region" aria-hidden={!open}>
        {open && (
          <div className="px-6 pb-6">
            <p className="text-gray-500 text-sm leading-relaxed">{item.answer[language]}</p>
          </div>
        )}
      </div>
    </div>
  )
}
