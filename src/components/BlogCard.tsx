import { ArrowRight, Calendar } from 'lucide-react'
import type { BlogPost } from '../types'

interface Props {
  post: BlogPost
}

export default function BlogCard({ post }: Props) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-card hover:-translate-y-2 transition-all duration-300">
      {/* Image */}
      <div
        className="h-48 flex items-center justify-center text-5xl relative"
        style={{ background: post.gradient }}
      >
        <span className="relative z-10 text-4xl">{post.icon}</span>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
        {/* Tag */}
        <div className="absolute top-4 left-4 z-20 bg-gold text-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {post.category}
        </div>
      </div>

      {/* Body */}
      <div className="p-7">
        <h3 className="text-navy font-semibold text-[0.97rem] leading-snug mb-3">{post.title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{post.excerpt}</p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Calendar size={12} />
            {post.date}
          </div>
          <button className="flex items-center gap-1 text-gold-dark font-semibold text-xs hover:gap-2 transition-all duration-200">
            Прочети <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}
