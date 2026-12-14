import { education, leadership } from '../data/site.jsx'
import { ExternalIcon } from './Icons'
import styles from './Education.module.css'

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="edu-title">
      <div className={`wrap ${styles.cols}`}>
        <div>
          <div className="sec-head">
            <h2 id="edu-title" className="sec-title">Education</h2>
          </div>
          <ul className={styles.schools}>
            {education.map((s) => (
              <li key={s.school} className={styles.school}>
                <p className={styles.date}>{s.date}<span className={styles.place}>{s.place}</span></p>
                <h3 className={styles.schoolName}>{s.school}</h3>
                <p className={styles.degree}>{s.degree}</p>
                {s.courses.length > 0 && (
                  <p className={styles.courses}><span className={styles.coursesLabel}>Coursework:</span> {s.courses.join(', ')}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div id="leadership">
          <div className="sec-head">
            <h2 className="sec-title">Leadership and research</h2>
          </div>
          <ul className={styles.lead}>
            {leadership.map((l) => (
              <li key={l.title} className={styles.leadItem}>
                <h3 className={styles.leadTitle}>{l.title}</h3>
                <p className={styles.leadOrg}>{l.org}</p>
                <p className={styles.leadDesc}>{l.desc}</p>
                {l.link && (
                  <a className="text-link" href={l.link.href} target="_blank" rel="noopener noreferrer">
                    {l.link.label}<ExternalIcon className={styles.ext} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
