export type Language = 'bg' | 'en' | 'de'

export interface MultiLang {
  bg: string
  en: string
  de: string
}

export interface Service {
  id: string
  icon: string
  title: MultiLang
  description: MultiLang
}

export interface CatalogItem {
  id: string
  icon: string
  title: MultiLang
  description: MultiLang
  longDescription?: MultiLang
  category: 'exterior' | 'windows' | 'protection' | 'bathroom'
  gradient: string
  features: MultiLang[]
  benefits?: MultiLang[]
}

export interface Testimonial {
  id: string
  text: string
  author: string
  location: string
  initials: string
  rating: number
}

export interface BlogPost {
  id: string
  icon: string
  title: string
  excerpt: string
  category: string
  date: string
  gradient: string
}

export interface FaqItem {
  question: MultiLang
  answer: MultiLang
}

export interface ProcessStep {
  number: number
  title: MultiLang
  description: MultiLang
}

export interface StatItem {
  value: number
  suffix: string
  label: string
  isAnimated: boolean
  display?: string
}

export interface TrustItem {
  icon: string
  label: string
}

export interface FilterOption {
  value: string
  label: string
}

export interface WhyFeature {
  icon: string
  title: MultiLang
  desc: MultiLang
}
