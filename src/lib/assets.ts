import { useCallback, useSyncExternalStore } from 'react'

/**
 * Every optional file the UI knows how to render. Nothing here needs to exist:
 * each consumer probes for the file and falls back to a designed placeholder
 * when it is missing. Drop the file into /public and it appears on next load —
 * no code change required.
 *
 *   public/resume.pdf              → Résumé buttons in the navbar + hero
 *   public/og.png                  → social preview card (1200x630)
 *   public/profile.jpg             → portrait in the About section
 *   public/projects/<id>.mp4       → project card plays it on hover / in view
 *   public/projects/<id>.jpg       → project card poster (also the video poster)
 *   public/logos/<company-id>.svg  → company mark on the experience card
 */
export const ASSETS = {
  resume: '/resume.pdf',
  profile: '/profile.jpg',
  og: '/og.png',
  projectVideo: (id: string) => `/projects/${id}.mp4`,
  projectPoster: (id: string) => `/projects/${id}.jpg`,
  companyLogo: (id: string) => `/logos/${id}.svg`,
} as const

/** Tri-state so the UI can hold its layout while a probe is in flight. */
export type AssetState = 'checking' | 'present' | 'missing'

type Listener = () => void

/**
 * Module-level store. Each URL is probed at most once per session and the
 * result is shared by every component asking about it, so a poster used in two
 * places costs one request.
 */
const resolved = new Map<string, boolean>()
const inFlight = new Set<string>()
const listeners = new Map<string, Set<Listener>>()

/**
 * A HEAD request is used rather than an <img onError> fallback because a 404
 * resolved by fetch is a normal outcome, so a missing optional asset never
 * writes a red error into the console. The content-type guard is what makes
 * this reliable under Vite's dev server, which answers unknown paths with the
 * SPA index.html shell instead of a 404 for some request shapes.
 */
function startProbe(url: string) {
  if (resolved.has(url) || inFlight.has(url)) return
  inFlight.add(url)

  fetch(url, { method: 'HEAD' })
    .then((res) => {
      if (!res.ok) return false
      const type = res.headers.get('content-type') ?? ''
      return !type.includes('text/html')
    })
    .catch(() => false)
    .then((exists) => {
      inFlight.delete(url)
      resolved.set(url, exists)
      listeners.get(url)?.forEach((notify) => notify())
    })
}

function snapshot(url?: string | null): AssetState {
  if (!url) return 'missing'
  const result = resolved.get(url)
  if (result === undefined) return 'checking'
  return result ? 'present' : 'missing'
}

const NOOP = () => () => {}

/**
 * Reports whether an optional asset is available.
 * Pass a falsy url to skip the check entirely (always 'missing').
 *
 * Implemented with useSyncExternalStore because the probe cache genuinely is
 * an external store: several components can await the same URL, and each needs
 * to re-render exactly once when it resolves.
 */
export function useAsset(url?: string | null): AssetState {
  const subscribe = useCallback(
    (onStoreChange: Listener) => {
      if (!url) return NOOP()

      let set = listeners.get(url)
      if (!set) {
        set = new Set()
        listeners.set(url, set)
      }
      set.add(onStoreChange)
      startProbe(url)

      return () => {
        set.delete(onStoreChange)
      }
    },
    [url],
  )

  const getSnapshot = useCallback(() => snapshot(url), [url])
  const getServerSnapshot = useCallback((): AssetState => 'missing', [])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/**
 * Placeholder links ('#', '', undefined) are treated as absent so the UI never
 * renders a call-to-action that goes nowhere.
 */
export function isRealLink(url?: string): url is string {
  if (!url) return false
  const trimmed = url.trim()
  return trimmed !== '' && trimmed !== '#'
}
