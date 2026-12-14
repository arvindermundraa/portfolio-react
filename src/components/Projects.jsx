import { flagship, coursework } from '../data/projects.js'
import { ArrowRightIcon, ExternalIcon, GitHubIcon } from './Icons'
import styles from './Projects.module.css'

function Metric({ metric }) {
  return (
    <div className={styles.metric}>
      <div className={styles.metricValue}>
        {metric.from && (<><span className={styles.from}>{metric.from}</span><ArrowRightIcon className={styles.arrow} /></>)}
        <span>{metric.to}</span>
        <span className={styles.unit}>{metric.unit}</span>
      </div>
      <p className={styles.metricLabel}>{metric.label}</p>
    </div>
  )
}

// Decorative preview of the case-study chart; the card's metric line already states the result.
function MiniStages({ stages }) {
  return (
    <div className={styles.mini} aria-hidden="true">
      <p className={styles.miniTitle}>hit@5 by pipeline stage</p>
      {stages.map((s) => (
        <div key={s.label} className={styles.miniRow}>
          <span className={styles.miniLabel}>{s.label}</span>
          <span className={styles.miniTrack}>
            <span className={`${styles.miniBar} ${s.bound ? styles.miniBound : ''}`} style={{ width: `${s.hit5 * 100}%` }} />
          </span>
          <span className={styles.miniValue}>{s.hit5.toFixed(2)}</span>
        </div>
      ))}
    </div>
  )
}

export function SelectedWork() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="work-title" className="sec-title">Selected work</h2>
          <p className="sec-intro">Four projects with public code and tests. Three have a case study with the problem, the key decisions and measured results.</p>
        </div>

        <div className={styles.featured}>
          {flagship.map((p, i) => (
            <article key={p.slug} className={`card ${styles.feature} ${i === 0 ? styles.featureWide : ''}`}>
              <div className={styles.featureMain}>
              <h3 className={styles.title}>
                {p.caseStudy === false ? (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className={styles.stretch}>{p.title}</a>
                ) : (
                  <a href={`/projects/${p.slug}`} className={styles.stretch}>{p.title}</a>
                )}
              </h3>
              <p className={styles.tagline}>{p.tagline}</p>
              <Metric metric={p.metric} />
              <div className={`chips ${styles.stack}`}>
                {p.stack.slice(0, i === 0 ? 7 : 5).map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
              <div className={styles.footer}>
                {p.caseStudy === false ? (
                  <span className={styles.read}><GitHubIcon /> View the code on GitHub</span>
                ) : (
                  <>
                    <span className={styles.read}>Read the case study</span>
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className={styles.repo}>
                      <GitHubIcon /> Code<span className="sr-only"> for {p.title} on GitHub</span>
                    </a>
                  </>
                )}
              </div>
              </div>
              {i === 0 && p.results?.stages && <MiniStages stages={p.results.stages} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MoreProjects() {
  return (
    <section id="more-projects" className="section" aria-labelledby="more-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="more-title" className="sec-title">Coursework and research</h2>
        </div>
        <ul className={styles.list}>
          {coursework.map((p) => (
            <li key={p.title} className={styles.row}>
              <div className={styles.rowMain}>
                <p className={styles.rowContext}>{p.context}</p>
                <h3 className={styles.rowTitle}>
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className={styles.stretch}>
                    {p.title}<ExternalIcon className={styles.ext} />
                  </a>
                </h3>
                <p className={styles.rowSummary}>{p.summary}</p>
              </div>
              <div className={styles.rowSide}>
                <p className={styles.rowMetric}>{p.metric}</p>
                <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
