import type { Testimonial } from '../types'

interface Props {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: Props) {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-md hover:-translate-y-1 hover:border-gold/20 transition-all duration-300">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} className="text-gold text-base">★</span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-navy to-navy-light flex items-center justify-center text-gold font-bold text-sm flex-shrink-0">
          {testimonial.initials}
        </div>
        <div>
          <div className="text-navy font-semibold text-sm">{testimonial.author}</div>
          <div className="text-gray-400 text-xs">{testimonial.location}</div>
        </div>
      </div>
    </div>
  )
}
