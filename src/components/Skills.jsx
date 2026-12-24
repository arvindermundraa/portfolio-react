import { skills } from '../data/site.jsx'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="skills-title" className="sec-title">Skills</h2>
          <p className="sec-intro">Only tools I’ve used at work, in the projects above or in student community work.</p>
        </div>
        <div className={styles.grid}>
          {skills.map((g) => (
            <div key={g.group} className={styles.group}>
              <h3 className={styles.name}>{g.group}</h3>
              <ul className="chips">{g.items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
