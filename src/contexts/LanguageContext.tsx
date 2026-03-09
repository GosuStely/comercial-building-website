/**
 * LanguageContext – lightweight i18n provider.
 * Supports Bulgarian (bg), English (en) and German (de).
 * Persists the selected language in localStorage and syncs
 * the <html lang="…"> attribute for screen readers.
 */
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import bg from '../i18n/locales/bg.json'
import en from '../i18n/locales/en.json'
import de from '../i18n/locales/de.json'

export type Language = 'bg' | 'en' | 'de'

const locales: Record<Language, typeof bg> = { bg, en: en as typeof bg, de: de as typeof bg }

export interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  /** Translate a dot-notation key, e.g. t('nav.home') */
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'bg',
  setLanguage: () => {},
  t: (key) => key,
})

/** Traverse nested translation object via dot-notation path */
function resolve(obj: Record<string, unknown>, path: string): string {
  const result = path.split('.').reduce<unknown>((curr, key) => {
    if (curr && typeof curr === 'object') return (curr as Record<string, unknown>)[key]
    return undefined
  }, obj)
  return typeof result === 'string' ? result : path
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('solars-lang')
    return (saved as Language) || 'bg'
  })

  const setLanguage = (lang: Language) => {
    setLang(lang)
    localStorage.setItem('solars-lang', lang)
    document.documentElement.lang = lang
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const t = (key: string): string =>
    resolve(locales[language] as unknown as Record<string, unknown>, key)

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

/** Hook to consume language context inside components */
export const useLanguage = () => useContext(LanguageContext)
