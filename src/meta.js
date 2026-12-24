import { caseStudies } from './data/projects.js'

const SITE_URL = 'https://portfolio-react-theta-gules.vercel.app'
const IMAGE = `${SITE_URL}/og.png`

export const routes = [
  { path: '/', file: 'index.html' },
  ...caseStudies.map((p) => ({ path: `/projects/${p.slug}`, file: `projects/${p.slug}.html` })),
]

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Arvinder Mundra',
  jobTitle: 'Software Engineer',
  url: SITE_URL,
  image: `${SITE_URL}/photo.jpg`,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Texas A&M University' },
    { '@type': 'CollegeOrUniversity', name: 'SRM Institute of Science and Technology' },
  ],
  knowsAbout: ['Java', 'Spring Boot', 'PostgreSQL', 'Google Cloud Platform', 'Retrieval-augmented generation', 'Python'],
  sameAs: ['https://github.com/arvindermundraa', 'https://www.linkedin.com/in/arvinder-mundraa'],
}

export function pageMeta(path) {
  if (path === '/') {
    return {
      title: 'Arvinder Mundra · Software Engineer, backend systems & AI',
      description:
        'Software engineer with two years of Java/Spring Boot microservices on GCP at Dun & Bradstreet and an M.S. in Data Science from Texas A&M (Dec 2026). Projects: a RAG agent over SEC filings, a nutrition coaching app for a research study, a partitioned PostgreSQL ledger and a secure banking API.',
      url: `${SITE_URL}/`,
      type: 'profile',
      image: IMAGE,
      jsonLd: { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person },
    }
  }
  const project = caseStudies.find((p) => `/projects/${p.slug}` === path)
  if (project) {
    return {
      title: `${project.title} · Arvinder Mundra`,
      description: project.tagline,
      url: `${SITE_URL}${path}`,
      type: 'article',
      image: IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: project.title,
        description: project.tagline,
        codeRepository: project.repo,
        author: { '@type': 'Person', name: 'Arvinder Mundra', url: SITE_URL },
      },
    }
  }
  return { title: 'Page not found · Arvinder Mundra', description: 'This page does not exist.', url: null, type: 'website', image: IMAGE }
}
