import { experience } from '../data/site.jsx'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="exp-title" className="sec-title">Experience</h2>
        </div>
        <ol className={styles.list}>
          {experience.map((job) => (
            <li key={job.company + job.date} className={styles.item}>
              <div className={styles.meta}>
                <p className={styles.date}>{job.date}</p>
                <p className={styles.place}>{job.place}</p>
              </div>
              <div className={styles.body}>
                <h3 className={styles.role}>
                  {job.role} <span className={styles.at}>at</span> <span className={styles.company}>{job.company}</span>
                </h3>
                <ul className={styles.bullets}>
                  {job.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                </ul>
                <div className="chips">{job.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
