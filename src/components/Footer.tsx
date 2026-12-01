import { FiArrowUp } from 'react-icons/fi'
import { site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-sticker bg-band py-10">
      <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold tracking-tight">{site.name}</p>
          <p className="mt-1.5 font-mono text-xs text-muted">
            © {year} · built with react, typescript &amp; tailwind
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-faint" title="Try it">
            psst · ↑↑↓↓←→←→BA
          </p>
        </div>

        <div className="flex items-center gap-2">
          {site.socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label={label}
            >
              <Icon size={16} />
            </a>
          ))}

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn-pop ml-2 px-4 py-2 text-xs shadow-sticker-sm"
            aria-label="Back to top"
          >
            cd ~
            <FiArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
