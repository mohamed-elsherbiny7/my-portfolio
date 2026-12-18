import { StaggerContainer, StaggerItem, Reveal } from '../motion/Motion'
import { skills } from '../../data/portfolio'
import SectionLabel from '../ui/SectionLabel'

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <Reveal><SectionLabel number="04">Skills &amp; tools</SectionLabel></Reveal>
      <StaggerContainer className="skills-grid">
        {skills.map(([title, items]) => (
          <StaggerItem className="skill-column" key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
