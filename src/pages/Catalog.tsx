import { useState } from 'react'
import PageHero from '../components/PageHero'
import CatalogCard from '../components/CatalogCard'
import CtaBanner from '../components/CtaBanner'
import FadeIn from '../components/FadeIn'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'
import { catalogItems, catalogFilters } from '../data/catalog'
import type { CatalogItem } from '../types'

export default function Catalog() {
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const { t } = useLanguage()

  const filtered: CatalogItem[] =
    activeFilter === 'all'
      ? catalogItems
      : catalogItems.filter((item) => item.category === activeFilter)

  // Map filter value to translation key
  const filterLabel = (value: string) => {
    const map: Record<string, string> = {
      all: t('catalog.filter.all'),
      exterior: t('catalog.filter.exterior'),
      windows: t('catalog.filter.windows'),
      protection: t('catalog.filter.protection'),
      bathroom: t('catalog.filter.bathroom'),
    }
    return map[value] ?? value
  }

  return (
    <>
      <SEO titleKey="nav.catalog" descriptionKey="catalog.hero.subtitle" />

      <PageHero
        title={t('catalog.hero.title')}
        subtitle={t('catalog.hero.subtitle')}
        crumbs={[{ label: t('common.home'), to: '/' }, { label: t('nav.catalog') }]}
      />

      <section className="py-20 bg-off-white" aria-label="Product catalog">
        <div className="max-w-6xl mx-auto px-6">
          {/* Filter buttons */}
          <div
            className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
            role="group"
            aria-label="Filter products by category"
          >
            {catalogFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                aria-pressed={activeFilter === f.value}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  activeFilter === f.value
                    ? 'bg-navy text-white border-navy shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-navy hover:text-navy'
                }`}
              >
                {filterLabel(f.value)}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            role="list"
            aria-label={`${filtered.length} products`}
          >
            {filtered.map((item, i) => (
              <FadeIn key={item.id} delay={i * 60}>
                <div role="listitem">
                  <CatalogCard item={item} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={t('catalog.cta.title')}
        subtitle={t('catalog.cta.subtitle')}
        secondaryLabel={t('catalog.cta.callNow')}
      />
    </>
  )
}
