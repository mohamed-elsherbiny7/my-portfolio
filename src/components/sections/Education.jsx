import { StaggerContainer, StaggerItem } from '../motion/Motion'
import { education, training } from '../../data/portfolio'
import SectionLabel from '../ui/SectionLabel'
import { useReducedMotion } from 'framer-motion'

export default function Education() {
  const reduceMotion = useReducedMotion()

  return (
    <StaggerContainer as="section" className="credentials-section" id="education">
      <StaggerItem
        className="education-section"
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      >
        <SectionLabel number="05">Education</SectionLabel>
        <article className="credential-card">
          <p>{education.date}</p>
          <h3>{education.degree}</h3>
          <span>{education.faculty}</span>
          <span>{education.university}</span>
          <strong>{education.grade}</strong>
        </article>
      </StaggerItem>

      <StaggerItem className="training-section" id="training">
        <SectionLabel number="06">Training</SectionLabel>
        <StaggerContainer className="training-list">
          {training.map((item) => (
            <StaggerItem
              as="article"
              className="credential-card"
              key={item.institution}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <p>{item.duration}</p>
              <h3>{item.institution}</h3>
              <span>{item.program}</span>
              <ul>
                {item.topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </StaggerItem>
    </StaggerContainer>
  )
}
