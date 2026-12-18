import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { motionEase } from './constants'

const revealVariants = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: motionEase },
  },
})

const staggerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.02 },
  },
}

const staggerItemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: motionEase },
  },
}

export function HeroEntrance({ as = 'div', delay = 0, children, ...props }) {
  const Element = motion[as]
  const reduceMotion = useReducedMotion()

  return (
    <Element
      initial={reduceMotion ? false : { opacity: 0, y: -28 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: motionEase }}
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

export function HeroPortrait({ children, className }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const parallax = useSpring(
    useTransform(scrollYProgress, [0, 1], [18, -18]),
    { stiffness: 120, damping: 24, mass: 0.5 },
  )

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96, clipPath: 'inset(7% 7% 7% 7% round 3px)' }}
      animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 3px)' }}
      transition={{ duration: 0.9, delay: 0.18, ease: motionEase }}
      style={reduceMotion ? undefined : { y: parallax }}
    >
      {children}
    </motion.div>
  )
}
