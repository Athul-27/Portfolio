import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export const THEME_OPTIONS = [
  { id: 'emerald', label: 'Emerald', swatch: 'rgb(52, 211, 153)', voidRgb: '6,18,13' },
  { id: 'matrix', label: 'Matrix Green', swatch: 'rgb(101, 205, 85)', voidRgb: '1,27,21' },
  { id: 'dark-tech', label: 'Dark Tech', swatch: 'rgb(255, 75, 75)', voidRgb: '5,5,5' },
  { id: 'amber', label: 'Amber', swatch: 'rgb(255, 176, 32)', voidRgb: '10,8,0' },
  { id: 'indigo', label: 'Indigo', swatch: 'rgb(129, 140, 248)', voidRgb: '6,6,15' },
]

export const THEMES = THEME_OPTIONS.map((t) => t.id)
export const DEFAULT_THEME = 'emerald'
export const STORAGE_KEY = 'portfolio-theme'

const VOID_RGB = Object.fromEntries(THEME_OPTIONS.map((t) => [t.id, t.voidRgb]))

const ThemeContext = createContext(null)

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && THEMES.includes(stored)) return stored
  } catch {
    return DEFAULT_THEME
  }
  return DEFAULT_THEME
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readStoredTheme)

  useEffect(() => {
    const applied = document.documentElement.getAttribute('data-theme')
    if (applied === theme) return
    if (applied && THEMES.includes(applied)) {
      setThemeState(applied)
    } else {
      document.documentElement.setAttribute('data-theme', theme)
    }
  }, [])

  const setTheme = useCallback((name) => {
    if (!THEMES.includes(name)) return
    document.documentElement.setAttribute('data-theme', name)
    try {
      window.localStorage.setItem(STORAGE_KEY, name)
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta && VOID_RGB[name]) {
        meta.setAttribute('content', `rgb(${VOID_RGB[name]})`)
      }
    } catch {
    }
    setThemeState(name)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}