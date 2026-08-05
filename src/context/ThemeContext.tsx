import { useEffect, useState, type ReactNode } from 'react'
import { ThemeContext } from './theme'

/**
 * The initial class is applied by the inline script in index.html so the theme
 * never flashes on first paint. This reads back from the DOM rather than
 * recomputing, keeping the two in sync.
 */
function readInitialTheme(): boolean {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(readInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    // Keeps native form controls, scrollbars and caret colours in step.
    root.style.colorScheme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggle = () => setDark((prev) => !prev)

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>{children}</ThemeContext.Provider>
  )
}
