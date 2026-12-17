import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { StoreProvider } from './lib/store'
import { About } from './pages/About'
import { ArticlePage } from './pages/Article'
import { Articles } from './pages/Articles'
import { Course } from './pages/Course'
import { Experience } from './pages/Experience'
import { Home } from './pages/Home'
import { LessonPage } from './pages/Lesson'
import { Newsletter } from './pages/Newsletter'
import { NotFound } from './pages/NotFound'
import { Styleguide } from './pages/Styleguide'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <StoreProvider>
          <ToastProvider>
            <ScrollToTop />
            <a
              href="#main"
              onClick={(event) => {
                event.preventDefault()
                document.getElementById('main')?.focus()
              }}
              className="sr-only z-[100] rounded-[10px] bg-yellow px-4 py-2 font-bold text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Lewati ke konten
            </a>
            <Nav />
            <main id="main" tabIndex={-1} className="focus:outline-none">
              <Routes>
                <Route index element={<Home />} />
                <Route path="course" element={<Course />} />
                <Route path="course/lessons/:slug" element={<LessonPage />} />
                <Route path="experience" element={<Experience />} />
                <Route path="articles" element={<Articles />} />
                <Route path="articles/:slug" element={<ArticlePage />} />
                <Route path="about" element={<About />} />
                <Route path="newsletter" element={<Newsletter />} />
                <Route path="styleguide" element={<Styleguide />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </HashRouter>
    </MotionConfig>
  )
}
