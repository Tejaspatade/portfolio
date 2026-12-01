import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import EasterEggs from './components/EasterEggs'

// Split out so the home page does not pay for a route most visitors never open.
const ExperienceDetail = lazy(() => import('./pages/ExperienceDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))

/**
 * Section order leads with proof: role and clients first, then work samples,
 * then stack, and only then the personal read. Keep this in step with
 * navLinks / sectionIds in data/site.ts — the navbar scroll-spy relies on the
 * ids appearing in this order.
 */
function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <>
      <EasterEggs />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/experience/:id"
          element={
            <Suspense fallback={null}>
              <ExperienceDetail />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={null}>
              <NotFound />
            </Suspense>
          }
        />
      </Routes>
    </>
  )
}

export default App
