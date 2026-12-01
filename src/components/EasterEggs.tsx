import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RETRO_TAP_EVENT } from '../lib/retro'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
].join(',')

/**
 * ↑↑↓↓←→←→BA (or five quick taps on the logo) toggles 8-bit mode: a `retro`
 * class on <html> that index.css turns into pixel type, square corners and
 * scanlines. Deliberately not persisted — it is a surprise, not a setting.
 */
export default function EasterEggs() {
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    let recent: string[] = []
    let taps: number[] = []
    let hideTimer: ReturnType<typeof setTimeout> | undefined

    const toggle = () => {
      const on = document.documentElement.classList.toggle('retro')
      setToast(on ? '★ CHEAT ACTIVATED: 8-BIT MODE ★' : '8-bit mode off. Enter the code again any time.')
      clearTimeout(hideTimer)
      hideTimer = setTimeout(() => setToast(null), 3200)
    }

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      recent = [...recent, key].slice(-10)
      if (recent.join(',') === KONAMI) {
        recent = []
        toggle()
      }
    }

    const onTap = () => {
      const now = Date.now()
      taps = [...taps.filter((t) => now - t < 2000), now]
      if (taps.length >= 5) {
        taps = []
        toggle()
      }
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener(RETRO_TAP_EVENT, onTap)
    return () => {
      clearTimeout(hideTimer)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(RETRO_TAP_EVENT, onTap)
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border-sticker bg-pop px-5 py-3 font-mono text-sm font-medium text-pop-on shadow-sticker"
          >
            {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
