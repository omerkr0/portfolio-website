export const emptyForm = { name: '', email: '', message: '' }

export function validateContact(fields) {
  const errors = {}
  if (!fields.name.trim() || fields.name.trim().length > 100) errors.name = 'Enter a name of 1–100 characters.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) || fields.email.length > 254) errors.email = 'Enter a valid email address.'
  if (!fields.message.trim() || fields.message.trim().length > 2000) errors.message = 'Enter a message of 1–2,000 characters.'
  return errors
}

export async function sendContact(config, fields, fetcher = fetch) {
  if (!config.service || !config.template || !config.publicKey) throw new Error('Contact form is not configured.')
  if (Object.keys(validateContact(fields)).length) throw new Error('Invalid contact details.')
  const result = await fetcher('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: config.service,
      template_id: config.template,
      user_id: config.publicKey,
      template_params: {
        from_name: fields.name.trim(),
        from_email: fields.email.trim(),
        to_name: 'Ömer Karaman',
        message: fields.message.trim(),
      },
    }),
  })
  if (!result.ok) throw new Error('Message could not be sent.')
}
