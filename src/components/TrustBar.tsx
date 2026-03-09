import type { TrustItem } from '../types'

interface Props {
  items: TrustItem[]
}

export default function TrustBar({ items }: Props) {
  return (
    <div className="bg-navy border-t border-white/5 py-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-white/65 text-sm font-medium">
              <span className="text-xl">{item.icon}</span>
              {item.label}
              {i < items.length - 1 && (
                <span className="hidden md:block w-px h-6 bg-white/10 ml-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
