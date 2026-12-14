import { profile } from '../data/site.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <p>© 2026 {profile.name}</p>
        <p className={styles.built}>
          Built with React and Vite, prerendered to static HTML.{' '}
          <a className="text-link" href="https://github.com/arvindermundraa/portfolio-react" target="_blank" rel="noopener noreferrer">Source</a>
        </p>
      </div>
    </footer>
  )
}
