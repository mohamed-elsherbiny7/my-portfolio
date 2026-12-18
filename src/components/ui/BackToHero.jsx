import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const SCROLL_DURATION_MS = 1150

function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - ((-2 * value + 2) ** 3) / 2
}

function scrollToTarget(targetPosition, duration) {
  const startPosition = window.scrollY
  const distance = targetPosition - startPosition
  const startedAt = performance.now()

  const step = (currentTime) => {
    const elapsed = currentTime - startedAt
    const progress = Math.min(elapsed / duration, 1)
    window.scrollTo(0, startPosition + (distance * easeInOutCubic(progress)))

    if (progress < 1) {
      window.requestAnimationFrame(step)
    }
  }

  window.requestAnimationFrame(step)
}

export default function BackToHero() {
  const [isFooterVisible, setIsFooterVisible] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const footer = document.getElementById('footer')
    if (!footer) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setIsFooterVisible(entry.isIntersecting),
      { threshold: 0.15 },
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  const handleBackToHero = () => {
    const hero = document.getElementById('hero')
    if (!hero) return

    const navbar = document.querySelector('.topbar')
    const navbarOffset = navbar?.getBoundingClientRect().height ?? 92
    const targetPosition = Math.max(
      0,
      hero.getBoundingClientRect().top + window.scrollY - navbarOffset,
    )

    if (reduceMotion) {
      window.scrollTo({ top: targetPosition, behavior: 'auto' })
      return
    }

    scrollToTarget(targetPosition, SCROLL_DURATION_MS)
  }

  return (
    <AnimatePresence>
      {isFooterVisible && (
        <motion.button
          className="back-to-hero"
          type="button"
          aria-label="Back to hero section"
          title="Back to hero"
          onClick={handleBackToHero}
          initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.86 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 24 }}
          whileHover={reduceMotion ? undefined : { y: -3 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        >
          <span aria-hidden="true">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
