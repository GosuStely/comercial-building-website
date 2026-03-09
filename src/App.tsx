import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import { LanguageProvider } from './contexts/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollTopButton from './components/ScrollTopButton'
import WhatsAppFloat from './components/WhatsAppFloat'
import SkipLink from './components/SkipLink'

// Lazy-loaded pages for better performance
const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const CatalogCategory = lazy(() => import('./pages/catalog/CatalogCategory'))
const About = lazy(() => import('./pages/About'))
const Blog = lazy(() => import('./pages/Blog'))
const Contact = lazy(() => import('./pages/Contact'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/** Minimal loading fallback – keeps layout stable during lazy load */
function PageLoader() {
  return (
    <div
      className="flex-1 flex items-center justify-center min-h-[60vh]"
      aria-label="Loading"
      aria-live="polite"
    >
      <div className="w-10 h-10 border-4 border-gold/30 border-t-gold rounded-full animate-spin" />
    </div>
  )
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <SkipLink />
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:id" element={<CatalogCategory />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollTopButton />
      <WhatsAppFloat />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LanguageProvider>
  )
}
