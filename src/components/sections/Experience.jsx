import { Reveal } from '../motion/Motion'
import { experience } from '../../data/portfolio'
import SectionLabel from '../ui/SectionLabel'

export default function Experience() {
  return (
    <section className="experience-section">
      <Reveal><SectionLabel number="03">Experience</SectionLabel></Reveal>
      <Reveal className="experience-card">
        <div className="experience-role">
          <p>{experience.date}</p>
          <h3>{experience.role}</h3>
          <span>{experience.company}</span>
          <span className="experience-project">{experience.project}</span>
        </div>
        <ul className="experience-list">
          {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </Reveal>
    </section>
  )
}
