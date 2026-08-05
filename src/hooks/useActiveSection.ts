import { useEffect, useState } from 'react'

/**
 * Tracks which section currently occupies the middle band of the viewport.
 * Used by the navbar to highlight the active link.
 *
 * The asymmetric rootMargin creates a thin horizontal band around 45% of the
 * viewport height; a section is "active" while it crosses that band, which
 * feels far steadier than switching on first pixel of intersection.
 */
export function useActiveSection<T extends string>(ids: readonly T[]): T {
  const [active, setActive] = useState<T>(ids[0])

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as T)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}
