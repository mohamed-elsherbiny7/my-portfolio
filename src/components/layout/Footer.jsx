import { Reveal } from '../motion/Motion'
import { socialLinks } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/Icons'

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
}

export default function Footer() {
  return (
    <Reveal as="footer" id="footer">
      <p>© 2026 Mohamed El-Sherbiny</p>
      <div className="social-links">
        {socialLinks.map(({ label, href, icon }) => {
          const Icon = socialIcons[icon]
          return (
            <a href={href} target="_blank" rel="noreferrer" aria-label={label} key={label}>
              <Icon />
            </a>
          )
        })}
      </div>
    </Reveal>
  )
}
