import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

/**
 * Reports whether an element is meaningfully on screen.
 * Used on touch devices, where there is no hover, to decide when a project
 * card's video should play.
 */
export function useInView(
  ref: RefObject<HTMLElement | null>,
  { threshold = 0.6, enabled = true }: { threshold?: number; enabled?: boolean } = {},
): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold, enabled])

  return inView
}

const HOVER_NONE = '(hover: none)'

function subscribeToPointer(onChange: () => void) {
  const query = window.matchMedia(HOVER_NONE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const getIsTouch = () => window.matchMedia(HOVER_NONE).matches
const getIsTouchServer = () => false

/** True on devices without a real hover pointer (phones, tablets). */
export function useIsTouch(): boolean {
  return useSyncExternalStore(subscribeToPointer, getIsTouch, getIsTouchServer)
}
