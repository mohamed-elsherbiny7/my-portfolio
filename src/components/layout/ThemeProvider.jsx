import { useEffect, useState } from 'react'
import { ThemeContext } from '../../hooks/useTheme'

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (
    typeof document !== 'undefined'
      ? (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
      : 'dark'
  ))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
