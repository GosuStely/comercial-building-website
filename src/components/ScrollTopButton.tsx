import { ArrowUp } from 'lucide-react'
import { useScrollTop } from '../helpers/useScrollTop'

export default function ScrollTopButton() {
  const { visible, scrollToTop } = useScrollTop()

  return (
    <button
      onClick={scrollToTop}
      aria-label="Нагоре"
      className={`fixed bottom-7 right-7 z-50 w-12 h-12 bg-gold text-navy rounded-lg flex items-center justify-center shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  )
}
