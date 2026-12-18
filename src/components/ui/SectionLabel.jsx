import { motion, useReducedMotion } from 'framer-motion'
import { motionEase } from '../motion/constants'

export default function SectionLabel({ number, children }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="section-label"
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 'some' }}
    >
      <span>{number}</span>
      <motion.span
        className="section-label-title"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.65, ease: motionEase },
          },
        }}
      >
        {children}
        <span className="section-label-accent" aria-hidden="true" />
      </motion.span>
    </motion.div>
  )
}
