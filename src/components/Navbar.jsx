import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Ömer Karaman home" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">ö.</span>
          <span>Ömer <strong>Karaman</strong></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation-links"
          onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Menu'}</button>
        <ul id="navigation-links" className={open ? 'nav-links is-open' : 'nav-links'}>
          {['Projects', 'About', 'Skills', 'Contact'].map(name => (
            <li key={name}><a href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
