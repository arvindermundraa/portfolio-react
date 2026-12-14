import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { pageMeta } from './meta.js'

export { routes } from './meta.js'

export function render(path) {
  const html = renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
  return { html, meta: pageMeta(path) }
}
