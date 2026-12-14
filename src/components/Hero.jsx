import { profile, headlineStats } from '../data/site.jsx'
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import styles from './Hero.module.css'

// The hero is the page's one entrance animation: name, then copy, then the results table.
// `enter` and `--d` are defined in index.css and switched off under reduced motion.
const d = (ms) => ({ '--d': `${ms}ms` })

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`enter ${styles.status}`} style={d(0)}>
            <span className={styles.dot} aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 id="hero-title" className={`enter ${styles.name}`} style={d(60)}>
            Arvinder<br />Mundra
          </h1>
          <p className={`enter ${styles.role}`} style={d(160)}>
            {profile.role}, {profile.focus}
          </p>
          <p className={`enter ${styles.summary}`} style={d(200)}>{profile.summary}</p>

          <div className={`enter ${styles.ctas}`} style={d(240)}>
            <a href="#work" className="btn btn-primary">See the work</a>
            <a href={profile.resume} className="btn" target="_blank" rel="noopener">
              <FileIcon /> Resume (PDF)
            </a>
            <div className={styles.socials}>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
            </div>
          </div>
        </div>

        <figure className={styles.photo}>
          <img
            src="/photo.jpg"
            srcSet="/photo-320.jpg 320w, /photo.jpg 640w"
            sizes="(max-width: 480px) 104px, (max-width: 860px) 136px, 300px"
            alt="Portrait of Arvinder Mundra"
            width="640"
            height="800"
            fetchPriority="high"
          />
          <figcaption className={styles.caption}>M.S. Data Science, Texas A&amp;M, December 2026</figcaption>
        </figure>
      </div>

      <div className={`wrap enter ${styles.ledgerWrap}`} style={d(320)}>
        <table className={styles.ledger}>
          <caption>Results at Dun &amp; Bradstreet, 2023–2025</caption>
          <tbody>
            {headlineStats.map((s) => (
              <tr key={s.value}>
                <td className={styles.value}>{s.value}</td>
                <th scope="row" className={styles.label}>{s.label}</th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
