import { createContext, useContext, useEffect, useState } from 'react'

export const THEMES = {
  dark: { label: 'Dark', icon: 'Moon' },
  light: { label: 'Light', icon: 'Sun' },
  'high-contrast': { label: 'High Contrast', icon: 'Contrast' },
  holiday: { label: 'Holiday', icon: 'Snowflake' },
  system: { label: 'System', icon: 'Monitor' },
}

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('aih-theme') || 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    const allThemes = Object.keys(THEMES)

    // Remove all theme classes
    root.classList.remove(...allThemes)

    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      root.classList.add(prefersDark ? 'dark' : 'light')
    } else {
      root.classList.add(theme)
    }

    localStorage.setItem('aih-theme', theme)
  }, [theme])

  // Listen for system preference changes when in system mode
  useEffect(() => {
    if (theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e) => {
      const root = document.documentElement
      root.classList.remove('dark', 'light')
      root.classList.add(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
