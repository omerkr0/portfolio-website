import { useState } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { github } from '../data'
import { emptyForm, sendContact, validateContact } from '../contact'

const config = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const ready = Boolean(config.service && config.template && config.publicKey)

export default function Contact() {
  const [fields, setFields] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: '', text: '' })

  const update = event => {
    const { name, value } = event.target
    setFields(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: '' }))
  }

  async function submit(event) {
    event.preventDefault()
    if (status.state === 'pending') return
    const messages = validateContact(fields)
    setErrors(messages)
    if (Object.keys(messages).length) {
      setStatus({ state: 'error', text: 'Please check the marked fields.' })
      return
    }
    setStatus({ state: 'pending', text: 'Sending your message…' })
    try {
      await sendContact(config, fields)
      setFields(emptyForm)
      setStatus({ state: 'success', text: 'Your message was sent. Thank you!' })
    } catch {
      setStatus({ state: 'error', text: 'Your message could not be sent. Your text is still here; please try again.' })
    }
  }

  return (
    <section id="contact" className="shell section" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <p className="eyebrow">04 / GET IN TOUCH</p>
          <h2 id="contact-title">Let’s build<br />something useful.</h2>
          <p>Interested in frontend or full-stack work? Explore my repositories and the product I’m currently building.</p>
          <div className="actions">
            <a className="button primary" href={github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub profile</a>
            <a href="https://returnsaver.co" className="button ghost" target="_blank" rel="noopener noreferrer">ReturnSaver AI <FaExternalLinkAlt aria-hidden="true" /></a>
          </div>
        </div>
        {ready ? (
          <form noValidate className="contact-form" onSubmit={submit}>
            {[
              { key: 'name', title: 'Name', max: 100, type: 'text' },
              { key: 'email', title: 'Email', max: 254, type: 'email' },
              { key: 'message', title: 'Message', max: 2000 },
            ].map(({ key, title, max, type }) => {
              const attrs = { id: key, name: key, value: fields[key], required: true, maxLength: max, disabled: status.state === 'pending', onChange: update, 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? key + '-error' : undefined }
              return <div key={key} className="field">
                <label htmlFor={key}>{title}</label>
                {type ? <input {...attrs} type={type} autoComplete={key} /> : <textarea {...attrs} rows="5" />}
                {errors[key] && <small id={key + '-error'} className="error">{errors[key]}</small>}
              </div>
            })}
            <p className={'form-status ' + status.state} role="status" aria-live="polite">{status.text}</p>
            <button className="button primary" type="submit" disabled={status.state === 'pending'}>{status.state === 'pending' ? 'Sending…' : 'Send message'}</button>
          </form>
        ) : (
          <div className="contact-note"><span aria-hidden="true">↗</span><p>See current work, project source code, and the latest public activity through the links.</p><small>The direct contact form is currently unavailable.</small></div>
        )}
      </div>
    </section>
  )
}
