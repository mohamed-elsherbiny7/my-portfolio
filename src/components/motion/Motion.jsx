import { motion, useReducedMotion } from 'framer-motion'
import { motionEase } from './constants'

const revealVariants = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: motionEase },
  },
})

const staggerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.02 },
  },
}

const staggerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: motionEase },
  },
}

export function HeroEntrance({ as = 'div', delay = 0, children, ...props }) {
  const Element = motion[as]
  const reduceMotion = useReducedMotion()

  return (
    <Element
      initial={reduceMotion ? false : { opacity: 0, y: -20 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: motionEase }}
      {...props}
    >
      {children}
    </Element>
  )
}

export function Reveal({ as = 'div', delay = 0, children, ...props }) {
  const Element = motion[as]
  const reduceMotion = useReducedMotion()

  return (
    <Element
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 'some' }}
      variants={reduceMotion ? undefined : revealVariants(delay)}
      {...props}
    >
      {children}
    </Element>
  )
}

export function StaggerContainer({ as = 'div', children, ...props }) {
  const Element = motion[as]
  const reduceMotion = useReducedMotion()

  return (
    <Element
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 'some' }}
      variants={reduceMotion ? undefined : staggerVariants}
      {...props}
    >
      {children}
    </Element>
  )
}

export function StaggerItem({ as = 'div', children, ...props }) {
  const Element = motion[as]
  const reduceMotion = useReducedMotion()
  const { whileHover, whileTap, ...elementProps } = props

  return (
    <Element
      variants={reduceMotion ? undefined : staggerItemVariants}
      whileHover={reduceMotion ? undefined : whileHover}
      whileTap={reduceMotion ? undefined : whileTap}
      {...elementProps}
    >
      {children}
    </Element>
  )
}
