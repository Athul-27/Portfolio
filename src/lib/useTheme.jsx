import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export const THEMES = ['emerald', 'matrix', 'dark-tech', 'amber', 'indigo']
export const DEFAULT_THEME = 'emerald'
export const STORAGE_KEY = 'portfolio-theme'

const VOID_RGB = {
  emerald: '6,18,13',
  matrix: '1,27,21',
  'dark-tech': '5,5,5',
  amber: '10,8,0',
  indigo: '6,6,15',
}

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