export default function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span> {children}
    </div>
  )
}
