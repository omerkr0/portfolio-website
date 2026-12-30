import { github } from '../data'

export default function Footer() {
  return (
    <footer className="shell footer">
      <p>© {new Date().getFullYear()} Ömer Karaman</p>
      <p>Designed and built with React.</p>
      <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    </footer>
  )
}
