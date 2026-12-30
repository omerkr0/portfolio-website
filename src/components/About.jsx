import { timeline } from '../data'
import { localTimeline } from '../i18n'
import { useLanguage } from '../language'

export default function About() {
  const { language, t } = useLanguage()
  return (
    <section id="about" className="shell section about" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">{t.backgroundLabel}</p>
        <h2 id="about-title">{t.backgroundTitle}<br />{t.backgroundAccent}</h2>
        <p className="section-lede">{t.backgroundA}</p>
        <p className="section-lede">{t.backgroundB}</p>
      </div>
      <ol className="timeline" aria-label={t.timeline}>
        {localTimeline(timeline, language).map(item => (
          <li key={item.name}>
            <span className="timeline-date">{item.date}</span>
            <div><h3>{item.name}</h3><p className="timeline-role">{item.role}</p><p>{item.detail}</p></div>
          </li>
        ))}
      </ol>
    </section>
  )
}
