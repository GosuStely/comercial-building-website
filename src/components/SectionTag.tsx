interface Props {
  children: React.ReactNode
  light?: boolean
}

export default function SectionTag({ children, light = false }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border mb-4 ${
        light
          ? 'bg-gold/10 text-gold border-gold/30'
          : 'bg-gold/10 text-gold-dark border-gold/25'
      }`}
    >
      {children}
    </span>
  )
}
