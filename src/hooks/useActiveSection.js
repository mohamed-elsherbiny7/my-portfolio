import { useEffect, useState } from 'react'
import { getSectionFromLocation, getSectionUrl, navigationItems } from '../data/navigation'

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState(getSectionFromLocation)

  useEffect(() => {
    const syncSectionFromLocation = () => {
      const sectionId = getSectionFromLocation()
      setActiveSection(sectionId)
      if (window.location.hash) {
        window.history.replaceState(null, '', getSectionUrl(sectionId))
      }
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    }

    syncSectionFromLocation()
    window.addEventListener('popstate', syncSectionFromLocation)
    return () => window.removeEventListener('popstate', syncSectionFromLocation)
  }, [])

  useEffect(() => {
    let observer
    const observeSections = () => {
      observer?.disconnect()
      const headerOffset = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 92
      observer = new IntersectionObserver((entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)
        if (visibleSections.length > 0) setActiveSection(visibleSections[0].target.id)
      }, {
        rootMargin: `-${headerOffset}px 0px -60% 0px`,
        threshold: 0,
      })
      navigationItems.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (section) observer.observe(section)
      })
    }

    observeSections()
    window.addEventListener('resize', observeSections)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
    }
  }, [])

  return activeSection
}
