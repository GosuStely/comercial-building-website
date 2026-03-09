import { useCounter } from '../helpers/useCounter'

interface Props {
  target: number
  suffix?: string
  className?: string
}

export default function Counter({ target, suffix = '', className = '' }: Props) {
  const { count, ref } = useCounter(target)
  return (
    <span ref={ref} className={className}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}
