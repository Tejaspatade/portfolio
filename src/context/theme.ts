import { createContext, useContext } from 'react'

export interface ThemeContextType {
  dark: boolean
  toggle: () => void
}

/**
 * Kept in a component-free module so ThemeContext.tsx exports only the
 * provider — Fast Refresh cannot hot-reload a file that mixes components with
 * other exports.
 */
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
