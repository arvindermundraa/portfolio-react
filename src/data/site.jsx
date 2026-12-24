// Every claim on the site comes from Resume/master-facts.md (the authority), the final resume
// (Resume/Optimized-2026-11-18/Arvinder-Mundra-SDE-Resume-TA.tex, the AI variant for the AI skills
// group) or a project's own code and README. Change the numbers here, not in components.

export const profile = {
  name: 'Arvinder Mundra',
  role: 'Software Engineer',
  focus: 'backend systems and AI',
  summary:
    'I build backend services that stay correct under load, and the data and retrieval systems around them. Two years shipping Java and Spring Boot microservices on GCP at Dun & Bradstreet, and an M.S. in Data Science from Texas A&M (Dec 2026).',
  availability: 'Available now for full-time software engineering roles · Open to relocation (US)',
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
    date: 'Aug 2025 – Dec 2026',
    bullets: [
      <>Ran weekly recitations and in-person and virtual office hours for five statistics courses (STAT 302, 650, 445/645, 636, 660), helping undergraduate and graduate students through applied statistics and R problems.</>,
      <>Wrote exams, homework and R solution keys with instructors, and built screen-reader-accessible LaTeX lecture decks for STAT 660 with Claude Code agents, checking each deck by hand until it scored <strong>95%+ on Ally</strong>.</>,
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
      <>Set up change data capture (CDC) from MySQL binlogs through Apache Kafka, and built ETL/ELT pipelines in Python, Java and Spark that load <strong>millions of records a day</strong> into Snowflake and BigQuery.</>,
      <>Reworked MySQL and PostgreSQL schemas, indexes, partitioning and stored procedures for warehouse consumers, cutting analytical report latency <strong>45%</strong>.</>,
      <>Shipped Docker services to Kubernetes on GCP and AWS through Jenkins CI/CD and Harness, with zero-downtime releases and infrastructure defined in Terraform.</>,
      <>Added SLI/SLO metrics, Datadog monitoring and Splunk log alerts to production services and took on-call shifts, cutting mean time to recovery (MTTR) for critical incidents <strong>30%</strong>.</>,
      <>Wrote JUnit tests first, documented designs and runbooks, and reviewed teammates’ code for PII masking, JWT auth and role-based access.</>,
      <>Engineered machine learning pipelines on GCP that feed multi-million-row financial datasets into model workflows, raising model refresh throughput <strong>40%</strong>, and wrote a Python entity-extraction microservice that turns unstructured text into structured fields.</>,
    ],
    stack: ['Java', 'Python', 'Spring Boot', 'Hibernate', 'gRPC', 'Apache Kafka', 'Spark', 'MySQL', 'PostgreSQL', 'Snowflake', 'BigQuery', 'GCP', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Harness', 'Datadog', 'Splunk'],
  },
  {
    company: 'Call Health Services',
    role: 'Business Intelligence Intern',
    place: 'Hyderabad, India',
    date: 'Mar 2023 – Apr 2023',
    bullets: [
      <>Automated ingestion of raw healthcare records with Python and REST APIs, saving <strong>15+ hours a week</strong> of manual data entry.</>,
      <>Built a medspaCy named-entity-recognition pipeline that pulls diagnoses from unstructured medical records, cutting manual data staging <strong>85%</strong>.</>,
    ],
    stack: ['Python', 'REST APIs', 'medspaCy', 'SQL'],
  },
]

export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'SQL', 'TypeScript', 'Bash', 'R'] },
  { group: 'Backend & frontend', items: ['Spring Boot', 'Hibernate / JPA', 'JWT', 'REST APIs', 'gRPC', 'Microservices', 'Apache Kafka', 'FastAPI', 'Spring Security', 'Angular', 'React Native'] },
  { group: 'Databases & data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Snowflake', 'BigQuery', 'Spark', 'PL/pgSQL', 'Stored procedures', 'Indexing', 'Partitioning', 'CDC'] },
  { group: 'Cloud & DevOps', items: ['GCP', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins CI/CD', 'Harness', 'GitHub Actions', 'Git', 'Datadog', 'Splunk', 'SLI/SLO monitoring', 'JUnit', 'MockMvc', 'pytest'] },
  { group: 'AI & retrieval', items: ['Claude API', 'Tool calling', 'Agents', 'RAG', 'Hybrid search (BM25 + LSA)', 'Reciprocal rank fusion', 'LLM-as-judge evaluation'] },
  { group: 'ML & data science', items: ['PyTorch', 'Hugging Face Transformers', 'Scikit-Learn', 'Optuna', 'NER (medspaCy)', 'PCA & clustering', 'pandas', 'NumPy'] },
]

export const education = [
  {
    school: 'Texas A&M University',
    degree: 'M.S., Data Science',
    place: 'College Station, TX',
    date: 'Aug 2025 – Dec 2026',
    courses: [
      'Data Mining and Analysis (ECEN 758)',
      'Artificial Intelligence (CSCE 625)',
      'Database & Computational Tools for Big Data (STAT 624)',
      'Math Foundations for Data Science (MATH 677)',
      'Statistical Foundations of Data Science (STAT 650)',
      'Statistical Computing with R & Python (STAT 654)',
      'Applied Analytics (STAT 656)',
      'Applied Multivariate Analysis and Statistical Learning (STAT 636)',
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
    title: 'Research publication, ICIoT 2023',
    org: 'Co-author',
    desc: '“Classification of carotid artery intima-media thickness ultrasound images with deep learning.” AIP Conference Proceedings 3075, 020242 (2024).',
    link: { href: 'https://doi.org/10.1063/5.0226744', label: 'Read the paper (DOI)' },
  },
  {
    title: 'Executive Lead, Technical Tracks',
    org: 'My Equation (student-run engineering community), Jul 2021 – Mar 2022',
    desc: 'Fine-tuned BERT (Hugging Face) and YOLOv5 models in PyTorch for text and image apps and served them from FastAPI endpoints. Wrote Python tooling and cron-scheduled Bash jobs that routed submissions across 13 technical tracks for a 1,200-member community. Mentored 400+ participants in the 14-day TechAnalogy workshop on applied ML/AI, with live instruction and hands-on project guidance in deep learning, NLP and computer vision.',
  },
]
