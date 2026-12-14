import StageBars from '../components/charts/StageBars'
import BarCompare from '../components/charts/BarCompare'
import { caseStudies } from '../data/projects.js'
import { ArrowLeftIcon, CheckIcon, GitHubIcon } from '../components/Icons'
import styles from './CaseStudy.module.css'

function Results({ project }) {
  const r = project.results
  if (r?.stages) return <StageBars stages={r.stages} caption={r.caption} />
  if (r?.comparisons) return <BarCompare comparisons={r.comparisons} caption={r.caption} />
  if (project.controls) {
    return (
      <div className={styles.controls}>
        <table>
          <caption className="sr-only">Security controls</caption>
          <thead><tr><th scope="col">Area</th><th scope="col">Control</th></tr></thead>
          <tbody>
            {project.controls.map((c) => (
              <tr key={c.area}><th scope="row">{c.area}</th><td>{c.control}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return null
}

export default function CaseStudy({ project }) {
  const i = caseStudies.indexOf(project)
  const next = caseStudies[(i + 1) % caseStudies.length]
  const hasChart = Boolean(project.results)

  return (
    <article className={styles.page} aria-labelledby="cs-title">
      <header className={`wrap ${styles.header}`}>
        <a href="/#work" className={styles.back}><ArrowLeftIcon /> All work</a>
        <h1 id="cs-title" className={styles.title}>{project.title}</h1>
        <p className={styles.tagline}>{project.tagline}</p>
        <div className={styles.headerRow}>
          <a href={project.repo} className="btn btn-primary" target="_blank" rel="noopener noreferrer"><GitHubIcon /> View the code</a>
          <ul className="chips" aria-label="Tech stack">{project.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
        </div>
      </header>

      <div className={`wrap ${styles.body}`}>
        <section className={styles.block} aria-labelledby="cs-problem">
          <h2 id="cs-problem" className={styles.h2}>The problem</h2>
          <p className={styles.prose}>{project.problem}</p>
        </section>

        <section className={styles.block} aria-labelledby="cs-design">
          <h2 id="cs-design" className={styles.h2}>Key decisions</h2>
          <div className={styles.decisions}>
            {project.approach.map((a) => (
              <div key={a.title} className={styles.decision}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.block} aria-labelledby="cs-results">
          <h2 id="cs-results" className={styles.h2}>{hasChart ? 'Results' : 'Security controls'}</h2>
          <div><Results project={project} /></div>
          {project.results?.takeaways && (
            <ul className={styles.takeaways}>
              {project.results.takeaways.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
        </section>

        <section className={styles.block} aria-labelledby="cs-quality">
          <h2 id="cs-quality" className={styles.h2}>Testing &amp; delivery</h2>
          <ul className={styles.checks}>
            {project.quality.map((q) => <li key={q}><CheckIcon />{q}</li>)}
          </ul>
        </section>

        {project.limits.length > 0 && (
          <section className={styles.block} aria-labelledby="cs-limits">
            <h2 id="cs-limits" className={styles.h2}>Trade-offs &amp; next steps</h2>
            <ul className={styles.limits}>
              {project.limits.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </section>
        )}

        <nav className={styles.next} aria-label="Next case study">
          <a href={`/projects/${next.slug}`}>
            <span className={styles.nextLabel}>Next case study</span>
            <span className={styles.nextTitle}>{next.title}</span>
          </a>
        </nav>
      </div>
    </article>
  )
}
