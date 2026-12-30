import { github } from '../data'
import { useLanguage } from '../language'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="shell footer">
      <p>© {new Date().getFullYear()} Ömer Karaman</p>
      <p>{t.footer}</p>
      <a href={github + '/portfolio-website'} target="_blank" rel="noopener noreferrer">{t.thisPortfolio} ↗<span className="sr-only">{t.newTab}</span></a>
    </footer>
  )
}
