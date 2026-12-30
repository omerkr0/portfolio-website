import { skills } from '../data'
import { useLanguage } from '../language'

export default function Skills() {
  const { t } = useLanguage()
  const headings = [t.interfaces, t.services, t.development]
  return (
    <section id="skills" className="shell section" aria-labelledby="skills-title">
      <div className="section-header">
        <div><p className="eyebrow">{t.toolkit}</p><h2 id="skills-title">{t.techHeading}</h2></div>
      </div>
      <div className="skill-grid">
        {skills.map((group, index) => (
          <article className="skill-group" key={group.title}>
            <p className="eyebrow">0{index + 1}</p>
            <h3>{headings[index]}</h3>
            <ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
