import Hero from '../components/Hero'
import { SelectedWork, MoreProjects } from '../components/Projects'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Education from '../components/Education'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <MoreProjects />
      <Skills />
      <Education />
      <Contact />
    </>
  )
}
