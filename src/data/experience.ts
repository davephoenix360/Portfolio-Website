export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  /** Skills tagged on LinkedIn for this role. */
  stack?: string[];
  kind?: 'work' | 'leadership';
};

export const experiences: ExperienceItem[] = [
  // ===============================
  // Professional Experience
  // ===============================
  {
    company: 'Dayforce',
    role: 'Software Engineer Intern — DevOps / Backend',
    period: 'May 2026 — Present',
    location: 'Remote · Toronto, ON',
    summary:
      'Backend and DevOps work on Dayforce\'s internal tooling — an ASP.NET Core API and a React client for backfill, restore, and database management.',
    highlights: [
      'Authored the Watchtower backfill status contract in the ASP.NET Core API, mapping provider responses into typed application states with DTOs, exception types, and unit tests — then migrated client queue workflows to the provider-neutral endpoints, raising client code coverage from 23% to 46% in one PR.',
      'Replaced drive-letter and default-path conventions with authoritative SQL Inventory disk classification — one shared eligibility rule across manual destination selection, submit-time API validation, and the automated restore path.',
      'Split server-disk inventory into a background refresh path publishing validated per-server snapshots and a decision path reading a persistent cache, retaining last-known-good through source interruptions.',
      'Removed database project definitions covering 42 tables, 4 stored procedures, and 9 views after reviewing downstream consumers.',
      'Hardened restore workflows with source-version validation and cache-backed server-disk checks to prevent unsafe restores.',
    ],
    stack: ['C#', '.NET', 'ASP.NET Core', 'React', 'TypeScript', 'SQL Server'],
    kind: 'work',
  },

  {
    company: 'Goodmorning.com',
    role: 'Software Developer Intern — Backend / DevOps',
    period: 'Jan 2025 — Aug 2025',
    location: 'Edmonton, AB',
    summary:
      'Backend and DevOps work on a high-traffic multi-brand e-commerce platform — REST APIs, query performance, and cloud-integrated data pipelines.',
    highlights: [
      'Designed and optimized complex SQL queries and API payloads, reducing latency by 20–30% across core endpoints.',
      'Built a Schema Difference Checker CLI in Python and Bash that detects live-to-dev database inconsistencies and posts read-only scan results to Slack.',
      'Designed an attribute-tagging + filtering architecture for product browse, cutting worst-case query runtime from 1010ms to 400ms (~60%) through query plan and index review.',
      'Built a scalable Google Ratings ingestion system (DB schema + AWS Lambda + Google Cloud APIs), establishing the baseline pattern for external data integrations.',
      'Spearheaded a Smartsheet → Google Sheets migration, extending Google Apps Script with protected ranges, row operations, and version-control-like functionality for non-technical teams.',
    ],
    stack: ['Python', 'Bash', 'PostgreSQL', 'MySQL', 'AWS Lambda', 'Google Cloud', 'Slack'],
    kind: 'work',
  },

  {
    company: 'Headstarter AI',
    role: 'Software Engineering Fellow',
    period: 'Jul 2024 — Sep 2024',
    location: 'Hybrid',
    summary:
      'Selected fellow in a competitive AI engineering program focused on building and shipping LLM-powered applications under tight weekly deadlines.',
    highlights: [
      'Shipped 5+ AI applications and APIs using Next.js, OpenAI/Groq, LangChain, Pinecone, and Stripe.',
      'Applied LLM application best practices — prompt/interface iteration, reliability-focused integration, and deployment-ready API design.',
      'Worked in Agile sprints with iterative builds, peer reviews, and engineering feedback.',
    ],
    stack: ['Next.js', 'OpenAI', 'Groq', 'LangChain', 'Pinecone', 'Stripe'],
    kind: 'work',
  },

  {
    company: 'University of Alberta',
    role: 'Software Developer Intern',
    period: 'May 2024 — Aug 2024',
    location: 'Edmonton, AB',
    summary:
      'Built engineering tools and algorithms for construction planning and visualization in a small research team.',
    highlights: [
      'Developed a C#/.NET Windows application layer to import 3D site models, capture pick/set targets in 3D space, and run end-to-end path-planning simulations.',
      'Designed a parameterized crane path-planning workflow that reduced lift-planning iteration time by approximately 15%.',
      'Delivered features on schedule while collaborating in a small engineering team.',
    ],
    stack: ['C#', '.NET', '3ds Max', 'MAXScript'],
    kind: 'work',
  },

  {
    company: 'Shipd',
    role: 'Problem Solver',
    period: 'Jul 2024 — Jan 2025',
    location: 'Remote',
    summary:
      'One of the top 10% of 3,000+ programmers selected for a paid coding-problem role — shipping efficient, low-complexity solutions under time pressure.',
    highlights: [
      'Selected into the top 10% of 3,000+ applicants.',
      'Delivered correct, minimal-complexity solutions to a stream of coding problems.',
    ],
    stack: ['Python', 'Algorithms', 'Data Structures'],
    kind: 'work',
  },

  {
    company: 'Harveyteck Web Resources',
    role: 'Front-End Developer Intern',
    period: 'Aug 2022 — Dec 2022',
    location: 'Port Harcourt, Nigeria',
    summary:
      'First internship — responsive web development and modern frontend workflows at a Port Harcourt web agency.',
    highlights: [
      'Built and deployed 7 fully responsive websites with HTML, CSS, Bootstrap, and Node.js, learning directly under a senior full-stack developer.',
      'Used Netlify for hosting and Git/GitHub for version control.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js', 'Netlify'],
    kind: 'work',
  },

  // ===============================
  // Leadership & Organizations
  // ===============================
  {
    company: 'Black Engineering Students\' Association (BESA) UofA',
    role: 'VP Academics',
    period: 'May 2026 — Present',
    location: 'Edmonton, AB',
    summary:
      'Executive member of UAlberta\'s BESA chapter. Lead academic programming and student support for Black engineering students.',
    highlights: [
      'Run academic support programming — study groups, exam prep sessions, course-matching for first- and second-year students.',
      'Pair with industry and faculty contacts to surface research, TA, and co-op opportunities for the membership.',
      'Co-organize technical workshops and speaker events with the rest of the executive team.',
    ],
    kind: 'leadership',
  },

  {
    company: 'Black Engineering Students\' Association (BESA) UofA',
    role: 'Co-VP Communications',
    period: 'Sep 2025 — May 2026',
    location: 'Edmonton, AB',
    summary:
      'Co-led communications for BESA — announcements, events, and member outreach.',
    highlights: [
      'Ran announcements and member outreach for the chapter across the academic year.',
      'Coordinated event communications alongside the rest of the executive team.',
    ],
    kind: 'leadership',
  },

  {
    company: 'Charles Daniel Educational Support Foundation',
    role: 'Founder & Director',
    period: 'May 2024 — Present',
    location: 'Port Harcourt, Nigeria · Hybrid',
    summary:
      'Founded and direct a non-profit corporation dedicated to supporting education and empowering students regardless of background or circumstances.',
    highlights: [
      'Registered and lead the foundation as a non-profit supporting student access to quality education and opportunity.',
      'Handle program strategy, operations, and community engagement.',
    ],
    kind: 'leadership',
  },
];
