import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import NotFound from './pages/NotFound'
import { findProject } from './data/projects.js'
import { pageMeta } from './meta.js'

function resolve(path) {
  const clean = path.replace(/\/+$/, '') || '/'
  if (clean === '/') return { page: <Home />, clean }
  const m = clean.match(/^\/projects\/([^/]+)$/)
  const project = m && findProject(m[1])
  if (project) return { page: <CaseStudy project={project} />, clean }
  return { page: <NotFound />, clean }
}

export default function App({ path }) {
  const { page, clean } = resolve(path)

  // The prerendered HTML already has the right <title>; this keeps `vite dev` in step.
  useEffect(() => {
    document.title = pageMeta(clean).title
  }, [clean])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar home={clean === '/'} />
      <main id="main" tabIndex={-1}>{page}</main>
      <Footer />
    </>
  )
}
