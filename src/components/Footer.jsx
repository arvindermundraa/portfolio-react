import { profile } from '../data/site.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <p>© 2026 {profile.name}</p>
      </div>
    </footer>
  )
}
