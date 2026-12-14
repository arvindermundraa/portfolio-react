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
    try { localStorage.setItem('theme', next) } catch { /* private mode */ }
  }
  return (
    <button type="button" className={className} onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
      <ContrastIcon width="18" height="18" />
    </button>
  )
}
