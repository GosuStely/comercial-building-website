import type { ProcessStep } from '../types'
import { useLanguage } from '../contexts/LanguageContext'

interface Props {
  step: ProcessStep
}

export default function ProcessCard({ step }: Props) {
  const { language } = useLanguage()
  const isEven = step.number % 2 === 0

  return (
    <div className="group relative z-10 text-center p-8 bg-white rounded-2xl border border-gray-100 hover:border-gold/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div
        className={`w-[72px] h-[72px] rounded-full flex items-center justify-center text-xl font-extrabold mx-auto mb-6 border-4 border-white ${
          isEven
            ? 'bg-gold text-navy shadow-gold'
            : 'bg-navy text-white shadow-[0_0_0_2px_#0D1B2A]'
        }`}
        aria-label={`Step ${step.number}`}
      >
        {step.number}
      </div>
      <h3 className="text-navy font-semibold text-[0.97rem] mb-3">{step.title[language]}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{step.description[language]}</p>
    </div>
  )
}
