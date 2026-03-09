import type { LucideIcon } from 'lucide-react'

interface Props {
  Icon: LucideIcon
  label: string
  children: React.ReactNode
}

export default function ContactDetail({ Icon, label, children }: Props) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 min-w-12 bg-navy rounded-xl flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-gold" />
      </div>
      <div>
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</div>
        <div className="text-navy font-medium text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  )
}
