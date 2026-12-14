import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { profile } from '../data/site.jsx'
import styles from './Navbar.module.css'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ home }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const href = (id) => (home ? `#${id}` : `/#${id}`)

  return (
    <header className={`${styles.nav} ${scrolled || open ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href={home ? '#top' : '/'} className={styles.logo}>
          <span className={styles.mark}>AM</span>
          <span className={styles.logoName}>{profile.name}</span>
          <span className="sr-only">, home</span>
        </a>

        <nav aria-label="Primary" className={styles.desktop}>
          <ul>
            {links.map((l) => (
              <li key={l.id}><a href={href(l.id)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle className={styles.iconBtn} />
          <a href={profile.resume} className={styles.resume} target="_blank" rel="noopener">Resume</a>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.burger}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`${styles.burgerLines} ${open ? styles.burgerOpen : ''}`} aria-hidden="true"><span /><span /></span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`} hidden={!open}>
        <ul>
          {links.map((l) => (
            <li key={l.id}><a href={href(l.id)} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
          <li><a href={profile.resume} target="_blank" rel="noopener" onClick={() => setOpen(false)}>Resume (PDF)</a></li>
        </ul>
      </nav>
    </header>
  )
}
