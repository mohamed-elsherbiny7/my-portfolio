import { motionEase } from '../motion/constants'
import { StaggerItem } from '../motion/Motion'
import { ArrowUpRight } from './Icons'

export default function ProjectCard({ project }) {
  return (
    <StaggerItem
      as="article"
      className="project-card"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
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
