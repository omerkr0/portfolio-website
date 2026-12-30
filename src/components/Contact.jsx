import { useState } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { github } from '../data'
import { emptyForm, sendContact, validateContact } from '../contact'
import { useLanguage } from '../language'

const config = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const ready = Boolean(config.service && config.template && config.publicKey)

export default function Contact() {
  const { t } = useLanguage()
  const [fields, setFields] = useState(emptyForm)
  const [invalidFields, setInvalidFields] = useState([])
  const [status, setStatus] = useState('')

  const update = event => {
    const { name, value } = event.target
    setFields(previous => ({ ...previous, [name]: value }))
    setInvalidFields(previous => previous.filter(key => key !== name))
  }

  async function submit(event) {
    event.preventDefault()
    if (status === 'pending') return
    const messages = validateContact(fields, t)
    setInvalidFields(Object.keys(messages))
    if (Object.keys(messages).length) {
      setStatus('invalid')
      return
    }
    setStatus('pending')
    try {
      await sendContact(config, fields)
      setFields(emptyForm)
      setStatus('success')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="shell section" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <p className="eyebrow">{t.contactTag}</p>
          <h2 id="contact-title">{t.contactTitle}<br />{t.contactAccent}</h2>
          <p>{t.contactIntro}</p>
          <div className="actions">
            <a className="button primary" href={github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> {t.githubProfile}<span className="sr-only">{t.newTab}</span></a>
            <a href="https://returnsaver.co" className="button ghost" target="_blank" rel="noopener noreferrer">ReturnSaver AI <FaExternalLinkAlt aria-hidden="true" /><span className="sr-only">{t.newTab}</span></a>
          </div>
        </div>
        {ready ? (
          <form noValidate className="contact-form" onSubmit={submit}>
            {[
              { key: 'name', title: t.name, max: 100, type: 'text' },
              { key: 'email', title: t.email, max: 254, type: 'email' },
              { key: 'message', title: t.message, max: 2000 },
            ].map(({ key, title, max, type }) => {
              const invalid = invalidFields.includes(key)
              const attrs = { id: key, name: key, value: fields[key], required: true, maxLength: max, disabled: status === 'pending', onChange: update, 'aria-invalid': invalid, 'aria-describedby': invalid ? key + '-error' : undefined }
              return <div key={key} className="field">
                <label htmlFor={key}>{title}</label>
                {type ? <input {...attrs} type={type} autoComplete={key} /> : <textarea {...attrs} rows="5" />}
                {invalid && <small id={key + '-error'} className="error">{t[key + 'Error']}</small>}
              </div>
            })}
            <p className={'form-status ' + (['invalid','failed'].includes(status) ? 'error' : status)} role="status" aria-live="polite">{status ? t[status] : ''}</p>
            <button className="button primary" type="submit" disabled={status === 'pending'}>{status === 'pending' ? t.sending : t.send}</button>
          </form>
        ) : (
          <div className="contact-note"><span aria-hidden="true">↗</span><p>{t.contactNote}</p><small>{t.unavailable}</small></div>
        )}
      </div>
    </section>
  )
}
