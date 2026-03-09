import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import PageHero from '../components/PageHero'
import BlogCard from '../components/BlogCard'
import FadeIn from '../components/FadeIn'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'
import { blogPosts, blogCategories } from '../data/blog'

const relatedServices = [
  { icon: '🏡', to: '/catalog/winter-gardens' },
  { icon: '⛱️', to: '/catalog/pergolas' },
  { icon: '🪟', to: '/catalog/pvc' },
  { icon: '🔒', to: '/catalog/shutters' },
]

export default function Blog() {
  const { t } = useLanguage()

  const relatedServiceLabels: Record<string, string> = {
    '/catalog/winter-gardens': t('catalog.filter.exterior') + ' – ' + 'Зимни Градини',
    '/catalog/pergolas': 'Пергули и Покриви',
    '/catalog/pvc': 'PVC и Алуминиева Дограма',
    '/catalog/shutters': 'Ролетни Щори',
  }

  return (
    <>
      <SEO titleKey="nav.blog" descriptionKey="blog.hero.subtitle" />

      <PageHero
        title={t('blog.hero.title')}
        subtitle={t('blog.hero.subtitle')}
        crumbs={[{ label: t('common.home'), to: '/' }, { label: t('nav.blog') }]}
      />

      <section className="py-20 bg-off-white" aria-label="Blog posts">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Posts */}
            <main className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {blogPosts.map((post, i) => (
                  <FadeIn key={post.id} delay={i * 60}>
                    <BlogCard post={post} />
                  </FadeIn>
                ))}
              </div>
            </main>

            {/* Sidebar */}
            <aside className="space-y-6" aria-label="Blog sidebar">
              {/* Categories */}
              <div className="bg-white rounded-2xl p-7 border border-gray-100">
                <h2 className="text-navy font-bold mb-1 pb-3 border-b-2 border-gold inline-block text-sm uppercase tracking-wider">
                  {t('blog.categories')}
                </h2>
                <div className="space-y-2 mt-4" role="list">
                  {blogCategories.map((cat) => (
                    <button
                      key={cat.label}
                      role="listitem"
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-off-white hover:bg-navy hover:text-white transition-all text-sm group"
                    >
                      <span className="text-gray-700 group-hover:text-white">{cat.label}</span>
                      <span className="text-xs bg-gray-200 text-gray-600 group-hover:bg-white/20 group-hover:text-white px-2 py-0.5 rounded-full">
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Related services */}
              <div className="bg-white rounded-2xl p-7 border border-gray-100">
                <h2 className="text-navy font-bold mb-4 text-sm uppercase tracking-wider">
                  {t('blog.relatedServices')}
                </h2>
                <nav aria-label="Related services">
                  <div className="space-y-2">
                    {relatedServices.map((s) => (
                      <Link
                        key={s.to}
                        to={s.to}
                        className="flex items-center gap-3 p-3 bg-off-white rounded-lg hover:bg-navy/5 transition-colors text-sm"
                      >
                        <span className="text-xl" aria-hidden="true">{s.icon}</span>
                        <span className="text-navy font-medium">{relatedServiceLabels[s.to] ?? s.to}</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>

              {/* CTA widget */}
              <div className="rounded-2xl p-7" style={{ background: '#0D1B2A' }}>
                <h2 className="text-gold font-bold mb-3 text-sm uppercase tracking-wider pb-2 border-b border-gold/30">
                  {t('blog.consultTitle')}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed mb-5">{t('blog.consultText')}</p>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-all text-sm mb-3"
                >
                  <Mail size={15} aria-hidden="true" /> {t('common.sendRequest')}
                </Link>
                <a
                  href="tel:+359888922959"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-sm"
                >
                  <Phone size={15} aria-hidden="true" /> +359 88 892 2959
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
