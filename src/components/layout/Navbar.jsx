import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { useTheme } from '../../hooks/useTheme'
import { navigationItems, getSectionUrl } from '../../data/navigation'
import { ArrowUpRight, MoonIcon, SunIcon } from '../ui/Icons'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredItem, setHoveredItem] = useState(null)
  const activeSection = useActiveSection()
  const navigateToSection = useSectionNavigation()
  const { theme, toggleTheme } = useTheme()
  const reduceMotion = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40)
  })

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  const indicatorSection = hoveredItem && hoveredItem !== 'contact' ? hoveredItem : activeSection

  return (
    <>
      {!reduceMotion && (
        <motion.div
          className="scroll-progress"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      )}
      <header className={scrolled ? 'topbar is-scrolled' : 'topbar'}>
        <a className="brand" href={getSectionUrl('top')} onClick={(event) => navigateToSection(event, 'top')} aria-label="Mohamed El-Sherbiny home">
          <span className="brand-word">ELSHERBINY</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
            {navigationItems.map(({ id, label, contact }) => (
              <a
                className={contact ? 'nav-contact' : undefined}
                href={getSectionUrl(id)}
                key={id}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={(event) => {
                  navigateToSection(event, id)
                  setMenuOpen(false)
                  setHoveredItem(null)
                }}
                onMouseEnter={() => setHoveredItem(id)}
                onMouseLeave={() => setHoveredItem(null)}
                onFocus={() => setHoveredItem(id)}
                onBlur={() => setHoveredItem(null)}
              >
                {label}
                {contact ? <ArrowUpRight /> : null}
                {!contact && indicatorSection === id && (
                  reduceMotion
                    ? <span className="nav-underline" aria-hidden="true" />
                    : <motion.span className="nav-underline" layoutId="nav-underline" transition={{ type: 'spring', stiffness: 380, damping: 32 }} aria-hidden="true" />
                )}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
