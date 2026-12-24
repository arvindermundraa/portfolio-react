import { useState } from 'react'
import { profile } from '../data/site.jsx'
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import styles from './Contact.module.css'

const FORM_ENDPOINT = 'https://formspree.io/f/xgodpgde'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState({ status: 'idle', message: '' })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) { e.currentTarget.reportValidity(); return }
    setState({ status: 'sending', message: 'Sending…' })
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setForm({ name: '', email: '', message: '' })
        setState({ status: 'sent', message: 'Thanks, your message is on its way. I’ll reply by email.' })
      } else {
        const data = await res.json().catch(() => ({}))
        setState({ status: 'error', message: data?.errors?.[0]?.message || `Something went wrong. Please email ${profile.email} instead.` })
      }
    } catch {
      setState({ status: 'error', message: `Network error. Please email ${profile.email} instead.` })
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.intro}>
          <h2 id="contact-title" className={`sec-title ${styles.title}`}>Get in touch</h2>
          <p className={styles.lead}>
            I’m available now for full-time backend, platform or AI engineering roles, and open to relocation (US). The fastest way to reach me is email.
          </p>
          <a href={`mailto:${profile.email}`} className={styles.email}>{profile.email}</a>
          <ul className={styles.links}>
            <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon /> LinkedIn</a></li>
            <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub</a></li>
            <li><a href={profile.resume} target="_blank" rel="noopener"><FileIcon /> Resume (PDF)</a></li>
            <li><a href={`mailto:${profile.email}`}><MailIcon /> Email</a></li>
          </ul>
        </div>

        <div className={`card ${styles.formCard}`}>
          <form onSubmit={onSubmit} noValidate aria-describedby="form-status">
            <div className={styles.field}>
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" autoComplete="name" required value={form.name} onChange={update('name')} />
            </div>
            <div className={styles.field}>
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} />
            </div>
            <div className={styles.field}>
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" name="message" rows={5} required value={form.message} onChange={update('message')} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={state.status === 'sending'}>
              {state.status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p id="form-status" role="status" aria-live="polite" className={`${styles.status} ${state.status === 'error' ? styles.error : ''}`}>
              {state.message}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
