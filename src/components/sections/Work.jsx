import { Reveal, StaggerContainer } from '../motion/Motion'
import { projects } from '../../data/projects'
import { ArrowUpRight } from '../ui/Icons'
import ProjectCard from '../ui/ProjectCard'
import SectionLabel from '../ui/SectionLabel'

export default function Work() {
  return (
    <section className="work-section" id="work">
      <Reveal className="section-heading" as="div">
        <div className="work-heading-title">
          <SectionLabel number="02">Selected work</SectionLabel>
          <span className="work-count">+10</span>
        </div>
        <a href="https://github.com/mohamed-elsherbiny7" target="_blank" rel="noreferrer">
          View GitHub <ArrowUpRight />
        </a>
      </Reveal>
      <StaggerContainer className="projects-grid">
        {projects.map((project) => <ProjectCard project={project} key={project.title} />)}
      </StaggerContainer>
    </section>
  )
}
