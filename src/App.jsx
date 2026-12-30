import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { LanguageContext } from './language'
import { strings, resolveLanguage, languageKey } from './i18n'

function initialLanguage() {
  let saved
  try { saved = window.localStorage.getItem(languageKey) } catch { /* private storage unavailable */ }
  return resolveLanguage(saved, navigator.language)
}

export default function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const t = strings[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description)
    try { window.localStorage.setItem(languageKey, language) } catch { /* private storage unavailable */ }
  }, [language, t])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <a className="skip-link" href="#main">{t.skip}</a>
      <Navbar />
      <main id="main">
        <Header />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LanguageContext.Provider>
  )
}
