import { ArrowUpRight } from './Icons'

export default function ArrowLink({ children, className, ...props }) {
  return (
    <a className={className} {...props}>
      {children} <ArrowUpRight />
    </a>
  )
}
