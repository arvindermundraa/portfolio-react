import { useId } from 'react'
import styles from './Charts.module.css'

const fmt = (v) => (v < 1 ? v.toFixed(2) : v >= 100 ? Math.round(v).toString() : v.toFixed(1))

// Two measures on very different scales, so each gets its own panel and axis
// rather than one shared (or dual) axis.
export default function BarCompare({ comparisons, caption }) {
  const id = useId()
  return (
    <figure className={styles.figure} aria-labelledby={`${id}-cap`}>
      <div className={styles.toolbar}>
        <p id={`${id}-cap`} className={styles.caption}>{caption}</p>
        <ul className={styles.legend} aria-hidden="true">
          <li><span className={`${styles.swatch} ${styles.swatchContext}`} />Legacy schema</li>
          <li><span className={styles.swatch} />Redesign</li>
        </ul>
      </div>

      <div className={styles.panels} aria-hidden="true">
        {comparisons.map((c) => {
          const max = c.legacy
          return (
            <div key={c.label} className={styles.panel}>
              <p className={styles.panelTitle}>{c.label}</p>
              <p className={styles.change}>{c.change}</p>
              {[
                { name: 'Legacy', v: c.legacy, context: true },
                { name: 'Redesign', v: c.redesign },
              ].map((b) => (
                <div key={b.name} className={styles.cmpRow}>
                  <span className={styles.cmpName}>{b.name}</span>
                  <div className={styles.cmpTrack}>
                    <span
                      className={`${styles.bar} ${b.context ? styles.barContext : ''}`}
                      style={{ width: `${Math.max((b.v / max) * 100, 0.8)}%` }}
                    />
                    <span className={styles.cmpValue} style={{ left: `${(b.v / max) * 100}%` }}>
                      {fmt(b.v)} {c.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      <details className={styles.table}>
        <summary>View as table</summary>
        <div className={styles.tableScroll} role="region" aria-label="Results table" tabIndex={0}>
          <table>
            <caption className="sr-only">{caption}</caption>
            <thead><tr><th scope="col">Operation</th><th scope="col">Legacy</th><th scope="col">Redesign</th><th scope="col">Change</th></tr></thead>
            <tbody>
              {comparisons.map((c) => (
                <tr key={c.label}>
                  <th scope="row">{c.label}</th>
                  <td>{fmt(c.legacy)} {c.unit}</td>
                  <td>{fmt(c.redesign)} {c.unit}</td>
                  <td>{c.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
