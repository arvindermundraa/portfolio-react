import { useId, useState } from 'react'
import styles from './Charts.module.css'

const METRICS = [
  { key: 'hit1', label: 'hit@1', desc: 'share of questions with a gold evidence page in the top 1' },
  { key: 'hit5', label: 'hit@5', desc: 'share of questions with a gold evidence page in the top 5' },
  { key: 'hit10', label: 'hit@10', desc: 'share of questions with a gold evidence page in the top 10' },
  { key: 'mrr', label: 'MRR@10', desc: 'mean of 1/rank of the first gold evidence page in the top 10; 0 if none' },
]
const TICKS = [0, 0.25, 0.5, 0.75, 1]
const fmt = (v) => v.toFixed(3).replace(/0$/, '')

// One series (pipeline stages), so no legend: the selected metric is named in the control
// and the axis. The upper bound is context, drawn as an outlined bar.
export default function StageBars({ stages, caption }) {
  const [metric, setMetric] = useState('hit5')
  const id = useId()
  const current = METRICS.find((m) => m.key === metric)

  return (
    <figure className={styles.figure} aria-labelledby={`${id}-cap`}>
      <div className={styles.toolbar}>
        <p id={`${id}-cap`} className={styles.caption}>{caption}</p>
        <div className={styles.segmented} role="group" aria-label="Metric shown in the chart">
          {METRICS.map((m) => (
            <button
              key={m.key} type="button" aria-pressed={metric === m.key}
              className={metric === m.key ? styles.segOn : ''} onClick={() => setMetric(m.key)}
            >{m.label}</button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {current.label}, {current.desc}. {stages.map((s) => `${s.label}: ${fmt(s[metric])}`).join('; ')}.
      </p>

      <div aria-hidden="true">
        <div className={styles.rows}>
          {stages.map((s) => {
            const v = s[metric]
            return (
              <div key={s.label} className={styles.row}>
                <div className={styles.label}>
                  {s.label}
                  {s.highlight && <span className={styles.tag}>default pipeline</span>}
                </div>
                <div className={styles.track}>
                  {TICKS.map((t) => <span key={t} className={styles.grid} style={{ left: `${t * 100}%` }} />)}
                  <span
                    className={`${styles.bar} ${s.bound ? styles.barBound : ''}`}
                    style={{ width: `${Math.max(v * 100, 0.6)}%` }}
                  />
                  <span className={styles.value} style={{ left: `${v * 100}%` }}>{fmt(v)}</span>
                  <span className={styles.tip}>
                    {METRICS.map((m) => (
                      <span key={m.key} className={m.key === metric ? styles.tipOn : ''}>
                        {m.label} <b>{fmt(s[m.key])}</b>
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
        <div className={styles.axis}>
          <span className={styles.axisSpacer} />
          <div className={styles.axisTicks}>
            {TICKS.map((t) => <span key={t} style={{ left: `${t * 100}%` }}>{t === 0 ? '0' : t.toFixed(2)}</span>)}
          </div>
        </div>
        <p className={styles.axisTitle}>{current.label} ({current.desc})</p>
      </div>

      <details className={styles.table}>
        <summary>View as table</summary>
        <div className={styles.tableScroll} role="region" aria-label="Results table" tabIndex={0}>
          <table>
            <caption className="sr-only">{caption}</caption>
            <thead><tr><th scope="col">Setup</th>{METRICS.map((m) => <th key={m.key} scope="col">{m.label}</th>)}</tr></thead>
            <tbody>
              {stages.map((s) => (
                <tr key={s.label}><th scope="row">{s.label}</th>{METRICS.map((m) => <td key={m.key}>{fmt(s[m.key])}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
