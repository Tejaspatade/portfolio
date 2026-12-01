import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SideRail from './components/SideRail'
import EasterEggs from './components/EasterEggs'

// Split out so the home page does not pay for a route most visitors never open.
const ExperienceDetail = lazy(() => import('./pages/ExperienceDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))

/**
 * Section order follows a classic engineer portfolio: intro, who I am, where
 * I've worked, what I've built, how to reach me. Keep this in step with
 * navLinks / sectionIds in data/site.ts — the navbar scroll-spy relies on the
 * ids appearing in this order.
 */
function Home() {
  return (
    <>
      <Navbar />
      <SideRail />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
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
