import { useState } from 'react'
import { Check, Copy, Phone, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import { personalInfo } from '../data/personalInfo.js'
import { socialLinks } from '../data/socialLinks.js'

// Optional: set VITE_CONTACT_ENDPOINT in .env to POST the form as JSON to a service
// (Formspree, Web3Forms, your own API). Without it, the form opens your email app.
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { kind: 'ok' | 'bad' | 'info', text }
  const [copied, setCopied] = useState(false)

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setStatus({ kind: 'bad', text: `Copy failed. My email is ${personalInfo.email}.` })
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return setStatus(null)

    if (endpoint) {
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
        if (!res.ok) throw new Error(String(res.status))
        setStatus({ kind: 'ok', text: 'Message sent. Thank you!' })
        setValues({ name: '', email: '', subject: '', message: '' })
      } catch {
        setStatus({ kind: 'bad', text: `The message was not sent. Email me directly at ${personalInfo.email}.` })
      }
      return
    }
    const body = `${values.message}\n\n${values.name}\n${values.email}`
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setStatus({ kind: 'info', text: 'Your email app should open with the message filled in. Nothing is sent until you press send there.' })
  }

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      {k === 'message'
        ? <textarea id="f-message" rows="5" value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} />
        : <input id={`f-${k}`} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />}
      {errors[k] && <span className="err" id={`e-${k}`} role="alert">{errors[k]}</span>}
    </div>
  )

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact">
        <div>
          <h2 id="contact-h" className="contact__big">Let’s build something.</h2>
          <div className="contact__list">
            <button className="contact__row" onClick={copyEmail}>
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />} {personalInfo.email}
              <em aria-live="polite">{copied ? 'copied' : 'copy'}</em>
            </button>
            <a className="contact__row" href={personalInfo.phoneHref}><Phone size={18} aria-hidden="true" /> {personalInfo.phone}</a>
            {socialLinks.map((s) => (
              <a key={s.id} className="contact__row" href={s.href} target="_blank" rel="noopener noreferrer"><SocialIcon name={s.icon} size={18} /> {s.label}</a>
            ))}
          </div>
        </div>
        <form className="form" onSubmit={onSubmit} noValidate>
          {field('name', 'Name', { autoComplete: 'name' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('subject', 'Subject')}
          {field('message', 'Message')}
          <button className="btn btn--solid" type="submit"><Send size={18} aria-hidden="true" /> Send message</button>
          {status && <p className={`note note--${status.kind === 'bad' ? 'bad' : status.kind === 'ok' ? 'ok' : ''}`} role="status">{status.text}</p>}
        </form>
      </div>
    </section>
  )
}
