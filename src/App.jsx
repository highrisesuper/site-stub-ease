import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import LoadScreen from './components/LoadScreen.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Safety from './pages/Safety.jsx'
import About from './pages/About.jsx'
import Testimonials from './pages/Testimonials.jsx'
import Contact from './pages/Contact.jsx'
import Reviews from './pages/Reviews.jsx'
import InstallSE2 from './pages/InstallSE2.jsx'
import CallConfirmed from './pages/CallConfirmed.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsOfService from './pages/TermsOfService.jsx'
import { CartProvider } from './lib/CartContext.jsx'
import { InventoryProvider } from './lib/InventoryContext.jsx'
import { trackPageview } from './lib/analytics.js'

// Page changes always open at the top of the new page; links with a #section
// land on that section. The jump is instant on purpose: the site uses smooth
// scrolling for in-page links, and a smooth scroll from far down a long page
// could be cut short (touch, late-loading images), leaving visitors at the
// bottom of the page they just opened.
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const prevPath = useRef(pathname)
  useLayoutEffect(() => {
    const samePage = prevPath.current === pathname
    prevPath.current = pathname
    let timer
    if (hash && hash.length > 1) {
      let tries = 0
      const go = () => {
        let el = null
        try {
          el = document.querySelector(hash)
        } catch {
          el = null
        }
        if (el) {
          el.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant', block: 'start' })
          // Late-loading images can move the section while scrolling; settle on it.
          timer = setTimeout(() => {
            const t = el.getBoundingClientRect().top
            if (t < -5 || t > 100) el.scrollIntoView({ behavior: 'instant', block: 'start' })
          }, samePage ? 1200 : 400)
        } else if (tries++ < 30) {
          timer = setTimeout(go, 100)
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }
      }
      if (!samePage) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      timer = setTimeout(go, samePage ? 0 : 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    // Re-check once after the new page has painted (images, reveal animations).
    timer = setTimeout(() => {
      if (window.scrollY !== 0) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, 120)
    return () => clearTimeout(timer)
  }, [pathname, hash, key])
  return null
}

// Counts one page view per route change for the CRM's "Website visitors"
// tool (cookie-free; see src/lib/analytics.js). Hash-only changes such as
// "/#roi-calculator" are the same page and don't count again.
function PageviewTracker() {
  const { pathname } = useLocation()
  useEffect(() => {
    trackPageview(pathname)
  }, [pathname])
  return null
}

export default function App() {
  const [loading, setLoading] = useState(true)

  const handleLoadDone = () => {
    setLoading(false)
    setTimeout(() => {
      try {
        const h = window.location.hash
        if (h && h.length > 1) {
          const el = document.querySelector(h)
          el && el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } catch {
        // ignore
      }
    }, 150)
  }

  return (
    <InventoryProvider>
      <CartProvider>
        {loading && <LoadScreen onDone={handleLoadDone} />}
        <div className="relative min-h-screen bg-void">
          <CustomCursor />
          <Navbar />
          <ScrollToTop />
          <PageviewTracker />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetail />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/about" element={<About />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/installse2" element={<InstallSE2 />} />
              <Route path="/call-confirmed" element={<CallConfirmed />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </InventoryProvider>
  )
}
