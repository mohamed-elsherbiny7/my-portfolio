import { useReducedMotion } from 'framer-motion'
import { getSectionUrl } from '../data/navigation'

export function useSectionNavigation() {
  const reduceMotion = useReducedMotion()

  return (event, sectionId) => {
    event.preventDefault()
    const nextUrl = getSectionUrl(sectionId)
    if (window.location.pathname !== nextUrl || window.location.hash) {
      window.history.pushState({ sectionId }, '', nextUrl)
    }
    const targetId = sectionId === 'top' ? 'hero' : sectionId
    document.getElementById(targetId)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }
}
