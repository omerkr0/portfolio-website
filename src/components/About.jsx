import { timeline } from '../data'

export default function About() {
  return (
    <section id="about" className="shell section about" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">02 / BACKGROUND</p>
        <h2 id="about-title">Engineering with<br />a product mindset.</h2>
        <p className="section-lede">I started with frontend development, then expanded into APIs, databases and end-to-end product development.</p>
        <p className="section-lede">Building ReturnSaver AI independently taught me to connect user experience with data and backend decisions, so I approach both the interface and what happens behind it.</p>
      </div>
      <ol className="timeline" aria-label="Education and professional background">
        {timeline.map(item => (
          <li key={item.name}>
            <span className="timeline-date">{item.date}</span>
            <div><h3>{item.name}</h3><p className="timeline-role">{item.role}</p><p>{item.detail}</p></div>
          </li>
        ))}
      </ol>
    </section>
  )
}
