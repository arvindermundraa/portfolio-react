// Every claim on the site comes from the final resume (Resume/Optimized-2026-11-18/
// Arvinder-Mundra-SDE-Resume-TA.tex, the AI variant for the AI skills group) or from a project's
// own README. Change the numbers here, not in components.

export const SITE_URL = 'https://portfolio-react-theta-gules.vercel.app'

export const profile = {
  name: 'Arvinder Mundra',
  role: 'Software Engineer',
  focus: 'backend systems and AI',
  summary:
    'I build backend services that stay correct under load, and the data and retrieval systems around them. Two years shipping Java and Spring Boot microservices on GCP at Dun & Bradstreet; finishing an M.S. in Data Science at Texas A&M in December 2026.',
  availability: 'Open to full-time software engineering roles from January 2027',
  location: 'College Station, TX',
  email: 'arvindermundraa@gmail.com',
  resume: '/resume.pdf',
  links: {
    github: 'https://github.com/arvindermundraa',
    linkedin: 'https://www.linkedin.com/in/arvinder-mundraa',
  },
}

export const headlineStats = [
  { value: '50K+', label: 'Requests a day through the Spring Boot services I built' },
  { value: '−40%', label: 'MySQL query latency on the Finance Analytics platform' },
  { value: '−25%', label: 'Cross-service login latency after the GCP auth migration' },
  { value: '−30%', label: 'Critical-incident MTTR after adding SLI/SLO alerting' },
]

export const experience = [
  {
    company: 'Texas A&M University',
    role: 'Graduate Teaching Assistant, Department of Statistics',
    place: 'College Station, TX',
    date: 'Aug 2025 – Present',
    bullets: [
      <>Support students across five statistics courses (STAT 302, 650, 445/645, 636, 660) with applied statistics and R in weekly recitations and in-person and virtual office hours.</>,
      <>Plan exam and homework coverage with instructors; write exams, homework and R solution keys for each course’s objectives; build screen-reader-accessible LaTeX lecture decks for STAT 660 that score <strong>95%+ on Ally</strong>.</>,
    ],
    stack: ['R', 'LaTeX', 'Statistics'],
  },
  {
    company: 'Dun & Bradstreet',
    role: 'Software Engineer',
    place: 'Hyderabad, India',
    date: 'Aug 2023 – Jul 2025',
    bullets: [
      <>Built Java microservices on Spring Boot and Hibernate for the Finance Analytics platform, handling <strong>50,000+ requests a day</strong>, and rewrote the MySQL access paths behind them to cut query latency <strong>40%</strong>.</>,
      <>Migrated legacy authentication services to GCP and rebuilt the login flow around REST contracts and gRPC calls between services, cutting cross-service login latency <strong>25%</strong>.</>,
      <>Set up change data capture (CDC) from MySQL binlogs through Apache Kafka, and reworked PostgreSQL and MySQL schemas, partitioning and stored procedures behind the Finance Analytics platform.</>,
      <>Shipped Docker services on Kubernetes via Jenkins CI/CD with zero-downtime releases and GCP infrastructure in Terraform.</>,
      <>Added SLI/SLO metrics, application monitoring and automated alerts to production services, cutting mean time to recovery for critical incidents by <strong>30%</strong>.</>,
      <>Wrote a Python entity-extraction microservice behind REST APIs that turns unstructured text into structured fields.</>,
    ],
    stack: ['Java', 'Spring Boot', 'Hibernate', 'gRPC', 'Apache Kafka', 'MySQL', 'PostgreSQL', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'],
  },
  {
    company: 'Call Health Services',
    role: 'Business Intelligence Intern',
    place: 'Hyderabad, India',
    date: 'Mar 2023 – Apr 2023',
    bullets: [
      <>Automated ingestion of raw healthcare records with Python and REST APIs into analysis-ready formats, saving <strong>15+ hours a week</strong> of manual data entry.</>,
      <>Built a medspaCy named-entity-recognition pipeline that pulls diagnoses from unstructured medical records, cutting manual data staging <strong>85%</strong>.</>,
    ],
    stack: ['Python', 'REST APIs', 'medspaCy', 'SQL'],
  },
  {
    company: 'My Equation',
    role: 'Executive Lead, Technical Tracks',
    place: 'Student-run engineering community, remote',
    date: 'Jul 2021 – Mar 2022',
    bullets: [
      <>Wrote Python tooling and cron-scheduled Bash jobs that routed asynchronous submissions across 13 technical tracks for a <strong>1,200-member</strong> community.</>,
    ],
    stack: ['Python', 'Bash', 'cron'],
  },
]

export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'SQL', 'Bash', 'R'] },
  { group: 'Backend', items: ['Spring Boot', 'Hibernate / JPA', 'JWT', 'REST APIs', 'gRPC', 'Microservices', 'Apache Kafka', 'FastAPI', 'Spring Security', 'Angular', 'React Native'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'PL/pgSQL', 'Stored procedures', 'Indexing', 'Partitioning', 'CDC'] },
  { group: 'Cloud & DevOps', items: ['GCP', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins CI/CD', 'GitHub Actions', 'Git', 'SLI/SLO monitoring', 'JUnit', 'pytest'] },
  { group: 'AI & retrieval', items: ['Claude API', 'Tool calling', 'Agents', 'RAG', 'Hybrid search (BM25 + dense)', 'Reciprocal rank fusion', 'LLM-as-judge evaluation'] },
  { group: 'ML & data science', items: ['PyTorch', 'Hugging Face Transformers', 'Scikit-Learn', 'Optuna', 'NER (medspaCy)', 'PCA & clustering', 'pandas', 'NumPy'] },
]

export const education = [
  {
    school: 'Texas A&M University',
    degree: 'M.S., Data Science',
    place: 'College Station, TX',
    date: 'Aug 2025 – Dec 2026',
    courses: [
      'Data Mining (ECEN 758)',
      'Artificial Intelligence (CSCE 625)',
      'Big Data Tools (STAT 624)',
      'Mathematical Foundations of Data Science (MATH 677)',
      'Statistical Foundations (STAT 650)',
      'Statistical Computing (STAT 654)',
      'Applied Analytics (STAT 656)',
    ],
  },
  {
    school: 'SRM Institute of Science and Technology',
    degree: 'B.Tech., Electronics & Computer Engineering',
    place: 'Chennai, India',
    date: 'Jul 2019 – Jun 2023',
    courses: [],
  },
]

export const leadership = [
  {
    title: 'Research publication, ICIOT 2023',
    org: 'Co-author',
    desc: '“Classification of Carotid Artery Intima-Media Thickness Ultrasound Images Using Deep Learning.”',
    link: {
      href: 'https://scholar.google.com/scholar?q=Classification+of+Carotid+Artery+Intima-Media+Thickness+Ultrasound+Images+Using+Deep+Learning+ICIOT+2023',
      label: 'Find on Google Scholar',
    },
  },
  {
    title: 'Workshop Mentor, Cognitive Applications',
    org: 'TechAnalogy',
    desc: 'Guided 400+ participants through a 14-day ML/AI workshop with live instruction and hands-on projects in computer vision, NLP and applied ML.',
  },
  {
    title: 'Event Coordinator, CSR',
    org: 'Dun & Bradstreet',
    desc: 'Coordinated 60+ volunteers across a school-bag donation drive (110+ bags), wall painting (10 murals) and tree planting (150+ saplings).',
  },
  {
    title: 'Committee Member, Social Services',
    org: 'Aaruush, SRM University',
    desc: 'Organized social-welfare projects at SRM’s national-level technical festival.',
  },
]
