import { HeroEntrance, Reveal } from '../motion/Motion'
import { contactContent } from '../../data/portfolio'
import { ArrowUpRight } from '../ui/Icons'

export default function Contact() {
  return (
    <Reveal as="section" className="contact-section" id="contact">
      <HeroEntrance as="p" className="eyebrow"><span /> {contactContent.eyebrow}</HeroEntrance>
      <h2>{contactContent.heading}</h2>
      <div className="contact-details">
        <a className="contact-email" href={`mailto:${contactContent.email}`}>
          {contactContent.email} <ArrowUpRight />
        </a>
        <a href={contactContent.phoneLink}>{contactContent.phone}</a>
        <span>{contactContent.location}</span>
      </div>
    </Reveal>
  )
}
