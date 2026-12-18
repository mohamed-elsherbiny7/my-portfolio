import { StaggerContainer, StaggerItem, Reveal } from '../motion/Motion'
import { skills } from '../../data/portfolio'
import SectionLabel from '../ui/SectionLabel'
import { motion, useReducedMotion } from 'framer-motion'

export default function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="skills-section" id="skills">
      <Reveal><SectionLabel number="04">Skills &amp; tools</SectionLabel></Reveal>
      <StaggerContainer className="skills-grid">
        {skills.map(([title, items]) => (
          <StaggerItem className="skill-column" key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <motion.li
                  key={item}
                  whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
