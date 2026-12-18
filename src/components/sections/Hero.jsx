import { motion, useReducedMotion } from 'framer-motion'
import profileImage from '../../assets/mohamed-hero.png'
import { heroContent } from '../../data/portfolio'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { HeroEntrance } from '../motion/Motion'
import { motionEase } from '../motion/constants'
import { getSectionUrl } from '../../data/navigation'
import ArrowLink from '../ui/ArrowLink'
import AvailabilityBadge from '../ui/AvailabilityBadge'

const cvUrl = `${import.meta.env.BASE_URL}${heroContent.cvFileName}`

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const navigateToSection = useSectionNavigation()

  return (
    <section className="hero-section" id="hero">
      <div className="hero-copy">
        <HeroEntrance as="p" className="eyebrow" delay={0.02}><span /> {heroContent.role}</HeroEntrance>
        <HeroEntrance as="h1" className="hero-title" delay={0.1}>
          {heroContent.headline}{' '}
          <motion.em
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: motionEase }}
          >
            {heroContent.highlight}
          </motion.em>
        </HeroEntrance>
        <HeroEntrance as="p" className="hero-description" delay={0.2}>
          {heroContent.description}
        </HeroEntrance>
        <HeroEntrance className="hero-actions" delay={0.28}>
          <ArrowLink
            className="primary-button"
            href={getSectionUrl('work')}
            onClick={(event) => navigateToSection(event, 'work')}
          >
            Explore my work
          </ArrowLink>
          <a className="text-button" href={cvUrl} download={heroContent.cvFileName}>
            Download CV
          </a>
        </HeroEntrance>
      </div>

      <motion.div
        className="portrait-wrap"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.16, ease: motionEase }}
      >
        <div className="portrait-frame">
          <img src={profileImage} alt="Mohamed El-Sherbiny" />
        </div>
        <HeroEntrance as="div" className="portrait-tag" delay={0.46}>
          <AvailabilityBadge />
        </HeroEntrance>
      </motion.div>
    </section>
  )
}
