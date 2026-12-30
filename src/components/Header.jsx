import { FaArrowDown, FaGithub } from 'react-icons/fa'
import { github } from '../data'

export default function Header() {
  return (
    <section id="home" className="shell hero" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> SOFTWARE DEVELOPER · ANKARA, TÜRKİYE</p>
        <h1 id="intro-title">Building software<br className="hero-break" /> that <span>works.</span></h1>
        <p className="intro">I’m Ömer Karaman, a frontend-focused full-stack developer and founder of ReturnSaver AI. I build clear, purposeful interfaces and the services that power them.</p>
        <div className="actions">
          <a className="button primary" href="#projects">Explore my work <FaArrowDown aria-hidden="true" /></a>
          <a className="button ghost" href={github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub <span className="sr-only">(opens in a new tab)</span></a>
        </div>
        <div className="hero-qualifiers" aria-label="Primary development areas">
          <span>React & TypeScript</span><span>APIs & databases</span><span>Product thinking</span>
        </div>
      </div>
      <div className="portrait-card">
        <img className="portrait" src={import.meta.env.BASE_URL + 'assets/profile.jpg'} alt="Portrait of Ömer Karaman" width="636" height="636" />
        <div className="portrait-caption">
          <span className="caption-index">/ 01 — INTRO</span>
          <strong>Ömer Karaman</strong>
          <span>Developer & founder</span>
        </div>
      </div>
    </section>
  )
}
