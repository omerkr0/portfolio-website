import { useState } from 'react'
import { useLanguage } from '../language'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label={t.nav}>
        <a className="brand" href="#home" aria-label={t.home} onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">ö.</span>
          <span>Ömer <strong>Karaman</strong></span>
        </a>
        <ul id="navigation-links" className={open ? 'nav-links is-open' : 'nav-links'}>
          {['projects', 'about', 'skills', 'contact'].map(key => (
            <li key={key}><a href={'#' + key} onClick={() => setOpen(false)}>{t[key]}</a></li>
          ))}
        </ul>
        <div className="nav-controls">
          <div className="language-switch" role="group" aria-label={t.language}>
            <button type="button" aria-label={t.english} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
            <button type="button" aria-label={t.turkish} aria-pressed={language === 'tr'} onClick={() => setLanguage('tr')}>TR</button>
          </div>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation-links"
            onClick={() => setOpen(value => !value)}>{open ? t.close : t.menu}</button>
        </div>
      </nav>
    </header>
  )
}
