import { Reveal } from '../motion/Motion'
import { aboutContent } from '../../data/portfolio'
import SectionLabel from '../ui/SectionLabel'

export default function About() {
  return (
    <section className="about-section" id="about">
      <Reveal><SectionLabel number="01">About</SectionLabel></Reveal>
      <Reveal className="about-copy" delay={0.05}>
        <h2>{aboutContent.heading}</h2>
        <div className="about-grid">
          {aboutContent.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Reveal>
    </section>
  )
}
