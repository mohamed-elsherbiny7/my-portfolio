import { motionEase } from '../motion/constants'
import { StaggerItem } from '../motion/Motion'
import { ArrowUpRight } from './Icons'
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function ProjectCard({ project }) {
  const reduceMotion = useReducedMotion()
  const rotateXValue = useMotionValue(0)
  const rotateYValue = useMotionValue(0)
  const rotateX = useSpring(rotateXValue, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(rotateYValue, { stiffness: 220, damping: 24 })

  const handlePointerMove = (event) => {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    rotateX.set(y * -5)
    rotateY.set(x * 5)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <StaggerItem
      as="article"
      className="project-card"
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.3, ease: motionEase }}
    >
      <div className="project-top">
        <span>{project.number}</span>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} live website`}
        >
          <ArrowUpRight />
        </a>
      </div>
      <div className="project-visual">
        <img className="project-preview" src={project.image} alt={`${project.title} website screenshot`} loading="lazy" />
      </div>
      <div className="project-info">
        <p>{project.subtitle}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul>
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </StaggerItem>
  )
}
