import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  edition: 'December 2026',

  personal: {
    name: 'Shafi Ahmed',
    title: 'Backend & AI Engineer',
    tagline:
      'I build multi-tenant backends and the LLM plumbing behind them, mostly in Python, Go and PostgreSQL.',
    email: 'shfahmd001@gmail.com',
    phone: '+91 8707074725',
    location: 'Hyderabad, India',
    linkedin: 'https://www.linkedin.com/in/shafi-ah01/',
    github: 'https://github.com/shafi-VM',
    resumeUrl: '/Shafi_Ahmed_Resume.pdf',
    bio: [
      "I'm a backend engineer who likes the unglamorous parts: tenant isolation, authorization, retrieval, and the checks that keep a system correct when nobody is watching.",
      'For the last year at Samyama.ai (formerly VaidhyaMegha) I have been the main backend author of QORRO, an AI platform for U.S. banks that is in UAT with a pilot bank. I wrote 590 of its 637 backend commits and all 75 database migrations.',
      'Outside work I fix bugs in open-source projects. 14 have been merged so far, across Medusa, Cal.com, CockroachDB, Cognee and Gitea.',
    ],
  },

  // Design-level write-ups of work on QORRO. No code, client names or internal details.
  caseStudies: [
    {
      id: 'tenancy',
      kicker: 'Multi-tenancy · PostgreSQL',
      headline: 'One CI check found five tables shipping without tenant protection',
      dek: "How QORRO keeps each bank's data apart even when application code gets it wrong.",
      myRole: 'Designed and built the tenancy model and the CI check.',
      problem:
        "QORRO serves several U.S. banks from one codebase. A single missed WHERE clause could show one bank's customers to another, and code review alone won't catch every one.",
      approach: [
        'Each bank gets its own Postgres database. A shared control plane knows which database belongs to which bank and routes each request there.',
        'Inside each database, about 75 row-level security policies are generated from code, so a new table gets the same rules as the rest.',
        'The app connects as a role that cannot bypass those policies, so even a buggy query only returns rows the current user may see.',
        'New banks are provisioned atomically from a pool of pre-built databases, so a failed onboarding never leaves a half-built tenant.',
        'A CI check compares the policies with the live schema catalog and fails the build if any table is unprotected.',
      ],
      result:
        'The first time the check ran, it found 5 tables that had shipped without protection. Now a new table without policies fails the build.',
      diagram: 'tenancy',
    },
    {
      id: 'backfill',
      kicker: 'Data engineering · PostgreSQL',
      headline: 'A 24-million-row update ran for 30 minutes, then threw all the work away',
      dek: 'Making a large backfill finish, and safe to restart.',
      myRole: 'Found the three failures by running the job, and rebuilt it.',
      problem:
        'A job had to attach labels to about 24 million bank transactions. Written as one UPDATE, it hit the 30 minute statement timeout and rolled back completely: nothing saved, and no progress to resume from.',
      approach: [
        'Split the job into date windows, so each batch commits on its own and a failure loses at most one window.',
        'Nothing indexed what a batch looks for, so every batch scanned all 24M rows. A partial index on only the rows that need labels covers 4.3M rows, 17.8% of the table.',
        'The database connection sometimes died mid-statement and hung instead of timing out; one run sat idle for 15 hours. Each window now reconnects and retries.',
        'The update skips rows that are already correct, so retrying a window is safe and cheap.',
      ],
      result: 'The job now finishes, and an interrupted run redoes at most one window instead of starting over.',
      diagram: 'backfill',
    },
    {
      id: 'llm',
      kicker: 'LLM infrastructure',
      headline: '500 records in, 20 out: making bulk AI generation survive rate limits',
      dek: 'What changed once the LLM layer stopped treating every error the same way.',
      myRole: 'Built the shared LLM layer and the batch and pre-warm paths.',
      problem:
        "Bankers' AI content is generated in bulk across hundreds of customer records. Provider rate limits meant only about 20 records of a 500-record batch finished per request, and opening a customer view meant a 14 second wait while content generated.",
      approach: [
        'One shared client over OpenAI, Anthropic and Gemini, used by all 17 code paths that call a model.',
        'Retries back off on rate limits, and never retry a client error that would fail the same way again.',
        'Bounded concurrency, with records that hit a limit deferred to a later pass instead of failing the batch.',
        "Token and latency logging on every call, and per-org quotas so one bank can't use up another's budget.",
        'Content is generated ahead of time for each org (pre-warming) instead of when a banker opens the page.',
      ],
      result:
        'In testing, batches keep going under rate limits instead of stopping at about 20 records, and the 14 second wait on each banker view is gone.',
      diagram: 'llm',
    },
    {
      id: 'guide',
      kicker: 'Applied AI · Privacy',
      headline: "A conversation guide that never sees a customer's name or account number",
      dek: 'Grounding an LLM in customer data without sending it personal data.',
      myRole: "Wrote 19 of the 20 commits in the guide's backend module, and most of the Salesforce Canvas integration.",
      problem:
        "Before a call, a banker wants to know what to talk about. For customers the models hadn't scored, the guide's prompt was one line, and it still asked questions about a model that did not exist.",
      approach: [
        "Each guide is grounded in the factors behind the bank's recommendation scores for that customer.",
        'For customers with no recommendation, a context layer describes what the bank can see: segment, products held, balances and activity.',
        'No personal data reaches the model: no names, contact details, account numbers or credit scores, balances are rounded, and SSNs, card numbers, emails and phone numbers are masked in any text that is sent.',
        'Business clients get business signals and products. Individuals are never asked about business goals.',
        "The guide shows inside the banker's CRM through Salesforce Canvas, and exports as a one-page PDF.",
      ],
      result:
        'Every customer gets a specific guide, including the ones the models never scored. It is in UAT with a pilot bank.',
      diagram: 'guide',
    },
  ],

  now: [
    'Main backend engineer on QORRO at Samyama.ai',
    'Fixing bugs upstream in Medusa, Cal.com and CockroachDB',
    'Open to full-time, contract or freelance work: remote, hybrid or on-site, and happy to relocate',
  ],

  experience: [
    {
      id: 1,
      company: 'Samyama.ai (formerly VaidhyaMegha)',
      companyUrl: 'https://samyama.ai',
      role: 'Software Developer',
      period: 'Jul 2024 to Present',
      location: 'Hyderabad, India',
      description:
        'Three products so far: QORRO, an AI platform for U.S. banks; AutoHive, a dealer management platform; and an internal API gateway in Go.',
      highlights: [
        'QORRO (Sep 2025 to now): main backend author, with 590 of 637 backend commits, about 290 of 330+ endpoints and all 75 migrations. Python, FastAPI, PostgreSQL, GCP.',
        'Designed database-per-bank tenancy with a shared control plane, and enforced isolation in Postgres itself: about 75 generated row-level security policies per bank, an app role that cannot bypass them, and a CI check that caught 5 tables shipping unprotected.',
        'Built the shared LLM layer over OpenAI, Anthropic and Gemini: retries that back off on rate limits, token and latency logging, and per-org quotas. Per-org pre-warming removed a 14 second wait on each banker view.',
        'Built hybrid RAG search (pgvector plus Postgres full-text), a Confluence connector that re-ingests only changed pages, Azure AD SSO, SCIM provisioning and TOTP MFA.',
        'AutoHive (May to Sep 2025): Razorpay payments backend in Spring Boot, with signature-verified webhooks, idempotent capture, refunds and ledger reconciliation.',
        'Service Gateway (Jul 2024 to May 2025): auth, schema-per-tenant RBAC, routing, Redis rate limiting and billing in Go; ported about 12 Python services to Go.',
      ],
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Go', 'React', 'GCP', 'Docker'],
    },
  ],

  education: [
    {
      id: 1,
      institution: 'Dayananda Sagar College of Engineering',
      degree: 'B.E. in Industrial Engineering & Management',
      period: 'Graduated Aug 2024',
      gpa: '8.01 / 10',
      location: 'Bangalore, Karnataka',
    },
  ],

  // Skills, organized the way a request actually flows through a system.
  stack: [
    {
      layer: 'API & Contracts',
      note: 'the surface area, typed and documented',
      items: ['FastAPI', 'Gin', 'REST APIs', 'Pydantic', 'OpenAPI / Swagger'],
    },
    {
      layer: 'Auth & Access',
      note: 'who can touch what, enforced top to bottom',
      items: ['PostgreSQL RLS', 'RBAC', 'Azure AD SSO', 'SCIM 2.0', 'TOTP MFA', 'JWT'],
    },
    {
      layer: 'Services & Logic',
      note: 'where the work happens',
      items: ['Python', 'Go', 'Multi-Tenancy', 'Service Weaver', 'Spring Boot'],
    },
    {
      layer: 'Data & Storage',
      note: 'source of truth, plus the fast paths',
      items: ['PostgreSQL', 'pgvector', 'Redis', 'BigQuery', 'SQLAlchemy', 'Alembic'],
    },
    {
      layer: 'AI & Retrieval',
      note: 'grounded answers over real documents',
      items: ['RAG', 'Hybrid Search', 'Embeddings', 'OpenAI', 'Anthropic', 'Gemini'],
    },
    {
      layer: 'Delivery & Infra',
      note: 'shipped and repeatable',
      items: ['Docker', 'GCP (Cloud Run, Cloud SQL, GCS)', 'AWS', 'GitHub Actions'],
    },
  ],

  languages: ['Python', 'Go', 'TypeScript', 'SQL', 'Java'],

  projects: [
    {
      id: 1,
      title: 'QORRO',
      tagline: 'AI platform for U.S. banks',
      category: 'Professional',
      proprietary: true,
      featured: true,
      description:
        'Gives bankers recommendations, LLM-written conversation guides and a policy knowledge base, on a multi-tenant FastAPI and PostgreSQL backend. In UAT with a pilot bank.',
      technologies: ['FastAPI', 'PostgreSQL', 'pgvector', 'GCP', 'OpenAI', 'Azure AD SSO', 'Salesforce Canvas'],
      highlights: [
        'Database-per-bank tenancy with about 75 row-level security policies per bank, generated from code and checked in CI.',
        'Conversation guides grounded in each customer\'s data and the bank\'s recommendation scores, with no PII sent to the model, shown inside Salesforce via Canvas.',
        'Knowledge base search combining pgvector embeddings with Postgres full-text search.',
        'Shared LLM layer over three providers, with rate-limit backoff, per-org quotas and token telemetry.',
      ],
    },
    {
      id: 2,
      title: 'Argus',
      tagline: 'Reliability control loop for LLM services',
      category: 'Personal',
      featured: true,
      description:
        'An LLM gateway that blocks answers citing identifiers missing from the retrieved context, and pulls a model out of rotation when its answer quality drops. Hackathon project; I was the primary author of a two-person team.',
      technologies: ['Go', 'OpenTelemetry', 'SigNoz'],
      highlights: [
        'Deterministic citation check that runs in under a millisecond.',
        'Uses traces to score answer quality per model and pull bad models out of rotation.',
      ],
      githubLink: 'https://github.com/shafi-VM/argus',
    },
    {
      id: 3,
      title: 'Olive',
      tagline: 'LLM inference logging and ingestion',
      category: 'Personal',
      featured: true,
      description:
        'An observability pipeline for LLM calls: an SDK records telemetry on every call and ships it through an ingestion service and queue into a Postgres store behind a metrics dashboard.',
      technologies: ['Next.js', 'Fastify', 'PostgreSQL', 'Redis', 'BullMQ', 'TypeScript', 'SSE', 'Docker'],
      highlights: [
        'SDK captures inference metadata across Gemini, OpenAI, OpenRouter and a key-free mock provider.',
        'Ingestion through Redis and BullMQ, with retries and a dead-letter queue.',
        'Token-by-token streaming over SSE, with mid-stream cancel.',
        'Dashboards for p50/p95 latency, throughput and token usage, with PII redacted before storage.',
      ],
      githubLink: 'https://github.com/shafi-VM/Olive',
    },
    {
      id: 4,
      title: 'Multiplayer Tic-Tac-Toe',
      tagline: 'Server-authoritative real-time game',
      category: 'Personal',
      description:
        'A real-time multiplayer game on Nakama with a server-authoritative Go match handler: matchmaking, a persistent leaderboard, timed mode, and server-side validation of every move.',
      technologies: ['Go', 'Nakama', 'PostgreSQL', 'React', 'TypeScript', 'WebSocket', 'Railway'],
      highlights: [
        'Clients send intent; the server validates each move and broadcasts the full state.',
        'Matchmaking, a server-enforced timed mode, and forfeit on disconnect.',
        'Leaderboard that tracks wins, losses and streaks across sessions.',
      ],
      githubLink: 'https://github.com/shafi-VM/lila-tictacto',
      liveLink: 'https://lila-tictacto.vercel.app',
    },
    {
      id: 5,
      title: 'Verifast NewsBot',
      tagline: 'RAG chatbot for news sites',
      category: 'Personal',
      description:
        'A chatbot for news websites that answers from retrieved articles, using Jina embeddings, a Qdrant vector store and the Gemini API. Built on my older GitHub account.',
      technologies: ['Node.js', 'Express', 'Qdrant', 'Redis', 'Gemini API', 'Jina AI', 'React'],
      highlights: [
        'Ranking that combines vector and full-text search results.',
        'Prompts that keep answers tied to the retrieved articles.',
        'Chat history in Redis with a configurable TTL.',
      ],
      githubLink: 'https://github.com/ita004/verifast-newsbot',
    },
    {
      id: 7,
      title: 'Analytics Engine',
      tagline: 'Event analytics API',
      category: 'Personal',
      description:
        'A backend for collecting website and app events and querying summaries, with API keys, Redis caching and rate limiting. Built on my older GitHub account.',
      technologies: ['TypeScript', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
      highlights: [],
      githubLink: 'https://github.com/ita004/analytics_engine',
    },
    {
      id: 8,
      title: 'Smart Bookmarks',
      tagline: 'Private bookmarks with real-time sync',
      category: 'Personal',
      description:
        "Google sign-in, row-level security so each user only sees their own bookmarks, and changes that sync live across open tabs.",
      technologies: ['Next.js', 'Supabase', 'PostgreSQL RLS', 'TypeScript'],
      highlights: [],
      githubLink: 'https://github.com/shafi-VM/abstrabit',
      liveLink: 'https://abstrabit-kd7k.vercel.app',
    },
    {
      id: 6,
      title: 'GeoTIFF Processing App',
      tagline: 'Geospatial image processing',
      category: 'Personal',
      description:
        'A full-stack app for comparing and processing GeoTIFF imagery, with a split-view map and area-of-interest clipping. Built on my older GitHub account.',
      technologies: ['React', 'TypeScript', 'Python', 'Rasterio', 'GDAL', 'Leaflet', 'Docker'],
      highlights: [
        'Leaflet split-view map with synchronized pan and zoom.',
        'Clip and align images using phase correlation.',
        'Contrast stretching tuned for SAR and optical imagery.',
      ],
      githubLink: 'https://github.com/ita004/geotiff-processing-app',
    },
  ],

  openSource: [
    {
      id: 1,
      repo: 'cockroachdb/cockroach',
      repoUrl: 'https://github.com/cockroachdb/cockroach',
      prNumber: 172083,
      prUrl: 'https://github.com/cockroachdb/cockroach/pull/172083',
      title: 'Cast the inlined constant to the variable\'s type in InlineConstVar',
      area: 'optimizer',
      description:
        'An optimizer rule swapped a column for a constant of a similar but not identical type, so type-sensitive filters silently dropped rows.',
      status: 'Merged',
    },
    {
      id: 2,
      repo: 'calcom/cal.com',
      repoUrl: 'https://github.com/calcom/cal.diy',
      prNumber: 29984,
      prUrl: 'https://github.com/calcom/cal.diy/pull/29984',
      title: "Don't scale zero-decimal currency amounts on PayPal order creation",
      area: 'payments',
      description:
        'Amounts in zero-decimal currencies like the Japanese yen were divided by 100, so a ¥10,000 booking asked PayPal to collect ¥100 and was still marked as paid.',
      status: 'Merged',
    },
    {
      id: 3,
      repo: 'calcom/cal.com',
      repoUrl: 'https://github.com/calcom/cal.diy',
      prNumber: 30039,
      prUrl: 'https://github.com/calcom/cal.diy/pull/30039',
      title: 'Respect zero-decimal currencies when charging and storing in HitPay',
      area: 'payments',
      description: 'The same 100x undercharge in the HitPay integration (yen, won and dong), in both the charge and the stored amount.',
      status: 'Merged',
    },
    {
      id: 4,
      repo: 'calcom/cal.com',
      repoUrl: 'https://github.com/calcom/cal.diy',
      prNumber: 29685,
      prUrl: 'https://github.com/calcom/cal.diy/pull/29685',
      title: 'Refund all seat payments when cancelling a paid seated booking',
      area: 'bookings',
      description: 'Cancelling a paid booking with several seats refunded only one attendee.',
      status: 'Merged',
    },
    {
      id: 5,
      repo: 'medusajs/medusa',
      repoUrl: 'https://github.com/medusajs/medusa',
      prNumber: 15532,
      prUrl: 'https://github.com/medusajs/medusa/pull/15532',
      title: 'Prevent a negative taxable base when stacking promotions',
      area: 'promotion',
      description: 'Stacking several promotions could push the taxable base below zero.',
      status: 'Merged',
    },
    {
      id: 6,
      repo: 'medusajs/medusa',
      repoUrl: 'https://github.com/medusajs/medusa',
      prNumber: 15886,
      prUrl: 'https://github.com/medusajs/medusa/pull/15886',
      title: 'Stop double-counting tax on discounts in refundable_total',
      area: 'utils',
      description:
        'For discounted items without tax-inclusive pricing, tax on the discount was counted twice, so customers with a pending return would be refunded less than they paid.',
      status: 'Merged',
    },
    {
      id: 7,
      repo: 'medusajs/medusa',
      repoUrl: 'https://github.com/medusajs/medusa',
      prNumber: 15538,
      prUrl: 'https://github.com/medusajs/medusa/pull/15538',
      title: 'Apply customer-group price lists when creating a draft order',
      area: 'core-flows',
      description: "Draft orders charged the default price instead of the customer's group price list.",
      status: 'Merged',
    },
    {
      id: 8,
      repo: 'medusajs/medusa',
      repoUrl: 'https://github.com/medusajs/medusa',
      prNumber: 15510,
      prUrl: 'https://github.com/medusajs/medusa/pull/15510',
      title: 'Clear the session cookie on DELETE /auth/session',
      area: 'auth',
      description: 'Logging out left the session cookie set.',
      status: 'Merged',
    },
  ],
};
