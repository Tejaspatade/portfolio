import { Link, useLocation } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import Snake from '../components/Snake'

/**
 * Any unknown URL (and any unknown /experience/:id) lands here. A dead end is
 * more fun with something to play.
 */
export default function NotFound() {
  const { pathname } = useLocation()

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden py-16">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-bloom" aria-hidden="true" />

      <div className="container-page relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div>
          <span className="sticker -rotate-3 bg-pop text-pop-on">404</span>
          <h1 className="mt-6 font-display text-[clamp(3rem,10vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
            GAME
            <br />
            OVER<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 break-all font-mono text-sm text-muted">
            cat: {pathname}: no such file or directory
          </p>
          <p className="mt-4 max-w-md text-lg text-muted">
            This page doesn&apos;t exist, but the snake does. Beat your best score, or head back to
            the portfolio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn-primary" aria-label="Back to portfolio">
              <FiArrowLeft className="h-4 w-4" />
              cd ~
            </Link>
          </div>
        </div>

        <Snake />
      </div>
    </main>
  )
}
