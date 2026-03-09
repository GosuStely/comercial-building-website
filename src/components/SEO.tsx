import { useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

interface SEOProps {
  titleKey: string
  descriptionKey: string
}

const siteName = 'Солар-75 | Solars-75'

/**
 * Lightweight SEO component – updates document.title and meta description
 * based on the current language. No external dependencies needed.
 */
export default function SEO({ titleKey, descriptionKey }: SEOProps) {
  const { t } = useLanguage()

  useEffect(() => {
    const title = t(titleKey)
    document.title = title ? `${title} | ${siteName}` : siteName

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = t(descriptionKey)
  }, [titleKey, descriptionKey, t])

  return null
}
