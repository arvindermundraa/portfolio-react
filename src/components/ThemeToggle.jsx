import { ContrastIcon } from './Icons'

function currentTheme() {
  const set = document.documentElement.dataset.theme
  if (set === 'light' || set === 'dark') return set
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ThemeToggle({ className = '' }) {
  const toggle = () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    // Browser bar color: index.html does the same for a saved theme on load.
    document.querySelectorAll('meta[data-scheme]').forEach((m) => { m.media = m.dataset.scheme === next ? 'all' : 'not all' })
    try { localStorage.setItem('theme', next) } catch { /* private mode */ }
  }
  return (
    <button type="button" className={className} onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
      <ContrastIcon width="18" height="18" />
    </button>
  )
}
