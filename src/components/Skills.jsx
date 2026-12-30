import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="shell section" aria-labelledby="skills-title">
      <div className="section-header">
        <div><p className="eyebrow">03 / TOOLKIT</p><h2 id="skills-title">Technologies I work with.</h2></div>
      </div>
      <div className="skill-grid">
        {skills.map((group, index) => (
          <article className="skill-group" key={group.title}>
            <p className="eyebrow">0{index + 1}</p>
            <h3>{group.title}</h3>
            <ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
