// Facts and figures come from each repository's code, README and results/ files.

const GH = 'https://github.com/arvindermundraa'

export const flagship = [
  {
    slug: 'financial-filings-rag-agent',
    title: 'Financial Filings RAG Agent',
    tagline:
      'A Claude tool-calling agent that answers analyst questions over 84 SEC filings and is instructed to cite the pages it retrieved.',
    metric: { from: '0.16', to: '0.58', unit: 'hit@5', label: 'top-5 retrieval hit rate on 150 FinanceBench questions, before and after adding the company and period router' },
    stack: ['Python', 'Claude API', 'FastAPI', 'BM25', 'TF-IDF + SVD', 'RRF', 'Docker', 'pytest', 'GitHub Actions'],
    repo: `${GH}/financial-filings-rag-agent`,
    problem:
      'Analyst questions such as “What was 3M’s FY2018 capital expenditure?” need an exact number from one page among roughly 12,000. Filings from different companies and years reuse the same headings and line items, so searching everything at once buries the right page among near-duplicates, and an LLM answering from memory will guess.',
    approach: [
      { title: 'Route before you search', body: 'A router reads the company and fiscal period out of the question and filters retrieval to that filing. It identifies a company in 89% of questions and the exact filing in 68%.' },
      { title: 'Hybrid retrieval with fusion', body: 'Okapi BM25 and dense vectors (TF-IDF 1–2 grams reduced to 256 dimensions with truncated SVD) are merged with reciprocal rank fusion (k = 60). Runs fully offline; p50 latency under 4 ms on a laptop CPU.' },
      { title: 'Finance-aware query processing', body: 'Prompt boilerplate is stripped and analyst terms are expanded into filing wording, e.g. “capex” → “purchases of property, plant and equipment”.' },
      { title: 'Citations are checked', body: 'Claude runs a tool-use loop with search_filings and an AST-based calculator (arithmetic only), a step limit, and a check that flags citations in the expected format to pages it never retrieved.' },
    ],
    results: {
      caption: 'Retrieval quality on 150 FinanceBench questions, searching 84 filings (11,948 pages, 34,110 chunks).',
      stages: [
        { label: 'Raw question, all filings', hit1: 0.053, hit5: 0.107, hit10: 0.173, mrr: 0.081 },
        { label: '+ query cleaning & finance synonyms', hit1: 0.04, hit5: 0.16, hit10: 0.233, mrr: 0.088 },
        { label: '+ company / fiscal-period router', hit1: 0.3, hit5: 0.58, hit10: 0.613, mrr: 0.408, highlight: true },
        { label: 'Upper bound: true filing given', hit1: 0.373, hit5: 0.72, hit10: 0.76, mrr: 0.511, bound: true },
      ],
      takeaways: [
        'Routing is the biggest lever: scoping to the right filing lifts hit@5 from 0.16 to 0.58.',
        'Query processing matters once the search is scoped: with the true filing given, it lifts hybrid hit@5 from 0.427 to 0.720.',
        'The remaining gap to the 0.72 upper bound is routing misses, not ranking.',
      ],
    },
    quality: [
      '51 unit tests, no network or API key needed',
      'GitHub Actions CI on every push',
      'Docker image builds the index at build time; the README documents a Google Cloud Run deployment',
      'LLM-as-judge evaluation code (CORRECT / INCORRECT / REFUSED) that also reports citation validity; no judge scores published yet',
    ],
    limits: [
      'Dense vectors are LSA so everything runs offline; a neural embedding model and a cross-encoder reranker should close part of the gap at hit@1.',
      'Tables lose structure in PDF text extraction; table-aware parsing would help numeric questions.',
      'All numbers are on the same 150 questions; there is no separate held-out set.',
    ],
  },
  {
    // From the final resume; no case-study page, the card links to the repository.
    slug: 'live-long-heart-strong',
    caseStudy: false,
    title: 'Live Long, Heart Strong',
    tagline:
      'A nutrition coaching app for a Texas A&M dietary research study: React Native on async FastAPI and MongoDB, with revocable JWT logins and per-route rate limits. The AI coach answers nutrition questions from 34 cited entries, and its log suggestions save only after the user confirms.',
    metric: { from: null, to: '650+', unit: 'pytest tests', label: 'in the repository, for a backend of 150+ REST endpoints' },
    stack: ['React Native', 'FastAPI', 'MongoDB', 'Pydantic', 'JWT', 'pytest'],
    repo: `${GH}/HDTW`,
  },
  {
    slug: 'transaction-db-redesign',
    title: 'PostgreSQL Ledger Redesign',
    tagline:
      'A banking ledger rebuilt from a naive single table into a partitioned schema with incremental balance sync, measured on the same 1M+ transactions.',
    metric: { from: '581 ms', to: '130 ms', unit: 'balance sync', label: 'after a 10,000-row batch, with 0 of 50,000 balances differing' },
    stack: ['PostgreSQL 17', 'PL/pgSQL', 'Range partitioning', 'Triggers', 'Python', 'pytest', 'Docker Compose', 'GitHub Actions'],
    repo: `${GH}/transaction-db-redesign`,
    problem:
      'The legacy ledger recomputed every balance by summing the entire table on each sync, so it slowed down as history grew. Statement queries scanned every row, nothing stopped orphan rows, wrong signs or overdrafts, and transfers were two separate inserts.',
    approach: [
      { title: 'Watermark-based incremental sync', body: 'ledger.sync_balances() remembers the last synced txn_id and folds in only newer rows, in batches, instead of re-summing history.' },
      { title: 'Partitions + the right index', body: '36 monthly range partitions plus a default, and a composite (account_id, txn_ts DESC) index, so a date-bounded statement reads only the matching months’ indexes.' },
      { title: 'Integrity in the database', body: 'Foreign keys, CHECK constraints on type and non-zero amount, and a trigger that checks sign against type. A BEFORE INSERT trigger checks the overdraft limit, counting unsynced activity; two simultaneous debits can still slip past it (see Trade-offs & next steps).' },
      { title: 'Atomic transfers and a drift check', body: 'ledger.transfer() writes both legs in one statement; ledger.balance_drift() recomputes from scratch and lists any account that disagrees.' },
    ],
    results: {
      caption: 'PostgreSQL 17.5 with 1,050,000 transactions across 50,000 accounts. Sync: median of 5 runs; statement: median of 200 queries, one random account each.',
      comparisons: [
        { label: 'Balance sync after a 10,000-row batch', legacy: 581, redesign: 129.5, unit: 'ms', change: '77.7% less time' },
        { label: '30-day statement for one account', legacy: 45.38, redesign: 0.13, unit: 'ms', change: '99.7% less time' },
      ],
      takeaways: [
        'Both designs run on identical data, so the speedup is measured, not estimated.',
        '0 of 50,000 account balances differ between the two designs; balance_drift() reports 0 rows.',
      ],
    },
    quality: [
      '14 pytest correctness tests against a real PostgreSQL instance',
      'CI runs the tests and a 100k-row smoke benchmark in a PostgreSQL service container on every push',
      'One-command local PostgreSQL with Docker Compose; the benchmark writes its results to results/',
    ],
    limits: [
      'Inserts pay for the trigger and the extra index; bulk loads disable row triggers the way a nightly import would.',
      'The primary key must include the partition key, so it is (txn_id, txn_ts), with a separate txn_id index for watermark lookups.',
      'Balances lag until the next sync; the overdraft check adds unsynced rows to make up for that.',
      'Known gap: two debits posted to one account at the same moment can both pass the overdraft check. The second waits for the row lock but still sums the rows it saw before waiting. The fix is to read the unsynced rows in a separate statement after taking the lock.',
      'Known gap: the watermark assumes transactions commit in id order. One that commits after a sync has passed its id is skipped by later syncs; balance_drift() reports it.',
    ],
  },
  {
    slug: 'secure-banking-platform',
    title: 'Secure Banking Platform',
    tagline:
      'A multi-tier banking app with JWT auth, RBAC, AES-256-GCM encryption at rest, and transfers that use ordered row locks and idempotency keys.',
    metric: { from: null, to: '14', unit: 'tests', label: 'integration and unit tests covering auth, RBAC, transfers, idempotency and encryption' },
    stack: ['Java', 'Spring Boot 3.3', 'Spring Security', 'JWT', 'JPA / Hibernate', 'H2 / PostgreSQL', 'Angular 18', 'GitHub Actions'],
    repo: `${GH}/secure-banking-platform`,
    problem:
      'A banking API has to stay correct when clients retry, when two transfers touch the same accounts at once, and when someone probes for other customers’ data. It also must never store full account numbers or phone numbers in plain text.',
    approach: [
      { title: 'Safe transfers', body: 'One database transaction; both account rows locked FOR UPDATE in id order so concurrent transfers can’t deadlock; balance check; two ledger entries.' },
      { title: 'Idempotency', body: 'An Idempotency-Key header and a unique (reference, type) constraint on ledger entries mean a deposit or transfer retried with the same key is applied once.' },
      { title: 'Authentication & authorization', body: 'BCrypt (cost 12) password hashing, HS256 JWT with 30-minute expiry, CUSTOMER and ADMIN roles; customers can only see and move money from their own accounts.' },
      { title: 'Encryption & uniform login errors', body: 'Account and phone numbers encrypted with AES-256-GCM through a JPA converter (fresh IV per value, tamper detection); the API only returns ****1234. The same error for unknown user and wrong password; another customer’s account returns 404, not 403.' },
    ],
    controls: [
      { area: 'Passwords', control: 'BCrypt, cost 12' },
      { area: 'Sessions', control: 'Stateless HS256 JWT, 30-minute expiry, kept in memory on the client' },
      { area: 'Access', control: 'RBAC: /api/admin/** admin-only; ownership checks on reads, deposits and the source of transfers' },
      { area: 'Data at rest', control: 'AES-256-GCM, fresh IV per value, tamper detection' },
      { area: 'Retries', control: 'Idempotency-Key header + unique ledger constraint' },
      { area: 'Concurrency', control: 'FOR UPDATE locks taken in id order' },
      { area: 'Input', control: 'Bean Validation on request bodies; service-layer checks for positive amounts, ≤ 2 decimals and a per-transaction limit' },
      { area: 'Enumeration', control: 'Identical login errors; 404 for other customers’ accounts' },
    ],
    quality: [
      '10 MockMvc integration tests against the full Spring context on in-memory H2: unauthenticated access, identical login errors, weak passwords, RBAC, transfers, overdraft with no partial writes, cross-customer access, idempotent deposit retries, invalid amounts, and phone and full account numbers not stored in plain text',
      '4 unit tests for AES-GCM round trips, unique IVs and tamper detection',
      'GitHub Actions runs the backend tests and the Angular production build on every push',
    ],
    limits: [
      'Development, tests and CI run on in-memory H2. PostgreSQL is supported through DATABASE_URL, but no automated test runs against it.',
      'No test runs transfers concurrently or retries a transfer with the same key yet; the lock order and the transfer retry check are in the code but untested.',
    ],
  },
]

export const coursework = [
  {
    title: 'Yelp Review Rating Classifier',
    context: '4-person team project, ECEN 758',
    repo: `${GH}/yelp-sentiment-analysis`,
    summary: 'BiLSTM vs CNN-BiLSTM in PyTorch with Optuna tuning for 5-class star ratings on 700,000 reviews.',
    metric: '67.6% test accuracy on 50,000 held-out reviews (chance: 20%)',
    stack: ['PyTorch', 'BiLSTM', 'Optuna', 'NLP'],
  },
  {
    title: 'Customer Segmentation',
    context: 'Individual project',
    repo: `${GH}/customer-segmentation`,
    summary: 'RFM and behavioral features for 4,306 customers from 541,909 transactions; PCA (4 components, 93.6% of variance), then K-Means, hierarchical clustering and DBSCAN.',
    metric: 'Chose 3-cluster K-Means; a logistic regression predicts a held-out customer’s cluster label with 99.65% accuracy',
    stack: ['Scikit-Learn', 'K-Means', 'PCA', 'pandas'],
  },
  {
    title: 'LSTM Stock Price Prediction',
    context: '3-person team project, STAT 656',
    repo: `${GH}/LSTM-Based-Stock-Price-Prediction`,
    summary: 'Next-day AAPL close from a 30-day window: single-layer baseline vs a 5-layer stacked LSTM on a chronological 80/10/10 split.',
    metric: 'Stacked model cut test MAE from $24.45 to $18.44',
    stack: ['PyTorch', 'LSTM', 'pandas'],
  },
  {
    title: 'Hospital Ward Epidemic Control',
    context: '3-person team project, STAT 636',
    repo: `${GH}/STAT636-Group17-hospital-centrality`,
    summary: 'Compared degree, betweenness, eigenvector and harmonic centrality for choosing whom to isolate, with weighted SIR simulations on a 75-person contact network. I owned the framing, data, network construction and integration.',
    metric: 'At low transmission, isolating 10 people cut the attack rate from 17.5% (random) to 4.8–7.0%',
    stack: ['R', 'igraph', 'Simulation'],
  },
]

export const caseStudies = flagship.filter((p) => p.caseStudy !== false)
export const findProject = (slug) => caseStudies.find((p) => p.slug === slug)
