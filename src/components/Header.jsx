import { FaArrowDown, FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { github } from '../data'
import { useLanguage } from '../language'

export default function Header() {
  const { t } = useLanguage()
  return (
    <section id="home" className="shell hero" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> {t.location}</p>
        <h1 id="intro-title">{t.heroA}<br /> <span>{t.heroB}</span></h1>
        <p className="intro">{t.intro}</p>
        <div className="actions">
          <a className="button primary" href="#projects">{t.explore} <FaArrowDown aria-hidden="true" /></a>
          <a className="button ghost" href={github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> {t.github} <span className="sr-only">{t.newTab}</span></a>
        </div>
        <div className="hero-qualifiers" aria-label={t.areas}>
          <span>React & TypeScript</span><span>{t.apiData}</span><span>{t.thinking}</span>
        </div>
      </div>
      <div className="portrait-card">
        <img className="portrait" src={import.meta.env.BASE_URL + 'assets/profile.jpg'} alt={t.portrait} width="636" height="636" />
        <div className="portrait-caption">
          <span className="caption-index">{t.introTag}</span>
          <strong>Ömer Karaman</strong>
          <span>{t.role}</span>
        </div>
        <a href="https://returnsaver.co" className="featured-shortcut" target="_blank" rel="noopener noreferrer">
          <span><small>{t.current}</small><b>{t.productLink}</b></span><FaExternalLinkAlt aria-hidden="true"/><span className="sr-only">{t.newTab}</span>
        </a>
      </div>
    </section>
  )
}
