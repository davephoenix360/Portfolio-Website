export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  tech: string[];
  links: ProjectLink[];
  image?: string;
  status?: string;
  featured?: boolean;
  impact?: string[];
  whatIDid?: string[];
  tradeoffs?: string;
};

export const projects: Project[] = [
  // ===============================
  // Flagship
  // ===============================
  {
    id: 'nexstepper',
    title: 'Nexstepper',
    summary: 'Production AI resume builder — one master resume, tailored per job description.',
    description:
      'Solo-built and deployed production AI resume builder. Keeps one master resume; paste a job description and the AI parses the role, scores the resume against it across four ATS dimensions, then rewrites the weak sections — tailored to the role, in your voice. PDF export in about a minute, with a chat co-pilot running the same schema-validated LLM workflows.',
    tags: ['Full-Stack', 'AI', 'Production', 'Solo'],
    tech: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Stripe',
      'Liveblocks',
      'OpenAI',
      'LangChain',
      'zod',
      'Vercel',
      'AWS',
    ],
    links: [
      { label: 'Live', href: 'https://nexstepper.com' },
      { label: 'GitHub', href: 'https://github.com/davephoenix360/nexstepper' },
    ],
    image: '/projects/nextep.png',
    status: 'Live',
    featured: true,
    impact: [
      'Designed and shipped the full product surface end-to-end — schema, API, UI, payments, deployment.',
      'Real-time collaboration layer via Liveblocks; Stripe billing and GDPR data controls live in production.',
      'Chat co-pilot reuses the same schema-validation pattern the LLM SDKs accept natively.',
    ],
    whatIDid: [
      'Designed the structured resume data model and the JD-parser + AI-tailoring pipeline.',
      'Built the AI chat co-pilot with OpenAI + LangChain and zod-validated structured outputs.',
      'Wired Stripe payments, Vercel + AWS deployment, and the Liveblocks real-time layer.',
    ],
    tradeoffs:
      'Optimized for fast iteration over feature breadth — the more advanced features ship behind a small paid gate to keep the surface auditable.',
  },

  // ===============================
  // Systems & low-level
  // ===============================
  {
    id: 'dragonshell',
    title: 'DragonShell',
    summary: 'Custom Unix-like shell in C — job control, pipelines, concurrency.',
    description:
      'Built a Unix-style shell from scratch in C. Implemented the process model, job control, command pipelines, and concurrency primitives, then debugged it against a real shell until behaviour matched. Lost a few lives to segfaults.',
    tags: ['Systems', 'C', 'Linux'],
    tech: ['C', 'Linux', 'POSIX', 'Signals', 'Job control', 'Pipelines'],
    links: [
      { label: 'GitHub', href: 'https://github.com/DIEPREYECD/dragonshell-f25-DIEPREYECD' },
    ],
    status: 'Completed',
    impact: [
      'Rebuilt core shell semantics from scratch — process creation, pipes, and job control.',
      'Matched real-shell behaviour through systematic debugging rather than special-casing.',
    ],
    whatIDid: [
      'Implemented the process/thread abstractions and the shell parsing layer.',
      'Wired signal handling for suspend, resume, and job control.',
      'Debugged concurrency and memory faults against a reference shell.',
    ],
    tradeoffs: 'Correctness over feature count — the shell is narrow but behaves correctly.',
  },

  {
    id: 'mapreduce',
    title: 'MapReduce + fs-sim',
    summary: 'Threadpool and distributed filesystem simulation in C.',
    description:
      'Implemented a MapReduce-style framework with a thread pool, plus a filesystem simulation built on it — the assignment2-mapreduce and assignment3-filesystem coursework. Race conditions were the wall-jump section; correctness came from reasoning about happens-before, not from guesswork.',
    tags: ['Systems', 'C', 'Concurrency'],
    tech: ['C', 'Threads', 'Mutexes', 'Threadpool', 'Filesystem sim', 'Makefile'],
    links: [
      {
        label: 'MapReduce',
        href: 'https://github.com/DIEPREYECD/assignment2-mapreduce-DIEPREYECD',
      },
      {
        label: 'fs-sim',
        href: 'https://github.com/DIEPREYECD/assignment3-filesystem-DIEPREYECD',
      },
    ],
    status: 'Completed',
    impact: [
      'Built a working threadpool with correct synchronization under concurrent load.',
      'Layered a filesystem simulation on top of the MapReduce runtime.',
    ],
    whatIDid: [
      'Implemented the threadpool, task queue, and worker scheduling.',
      'Designed the filesystem layer and its consistency model.',
      'Reasoned through race conditions with explicit synchronization.',
    ],
    tradeoffs: 'Prioritized deterministic behaviour over raw throughput.',
  },

  {
    id: 'os-labs',
    title: 'Operating Systems Labs (CMPUT 379)',
    summary: 'OS primitives in C under Linux — concurrency, synchronization, virtual memory.',
    description:
      'Implemented core operating system concepts in C under Linux: process and thread abstractions, synchronization primitives, and virtual memory simulations. Analyzed correctness and performance trade-offs through systematic testing.',
    tags: ['Systems', 'C', 'School'],
    tech: ['C', 'Linux', 'Semaphores', 'Mutexes', 'CAS', 'Virtual Memory'],
    links: [{ label: 'GitHub', href: 'https://github.com/DIEPREYECD/CMPUT-379' }],
    image: '/projects/placeholder.svg',
    status: 'Completed',
    impact: [
      'Implemented OS primitives under concurrency and memory constraints.',
      'Measured correctness and performance tradeoffs through repeatable tests.',
    ],
    whatIDid: [
      'Built process/thread abstractions and synchronization primitives.',
      'Implemented virtual memory simulations and benchmarks.',
    ],
    tradeoffs: 'Prioritized correctness and clarity over micro-optimizations.',
  },

  // ===============================
  // Applied & product
  // ===============================
  {
    id: 'streamer-university',
    title: 'Streamer University',
    summary: 'Unity 2D visual-novel-style stats game — gold release with a team.',
    description:
      'Built a 2D visual-novel-style stats management game in Unity. Designed the event-card system (branching outcomes, flags, fame/stress deltas), integrated minigames into the progression loop, and coordinated asset integration and bug triage as part of a multi-developer team. Shipped a polished gold release.',
    tags: ['Game Dev', 'Team', 'Shipped'],
    tech: ['Unity', 'C#', 'JSON / CSV', 'Git'],
    links: [
      { label: 'Play', href: 'https://diepreyecdd.itch.io/streamer-university' },
      { label: 'Trailer', href: 'https://youtu.be/DNCXtjDrRYQ' },
      { label: 'GitHub', href: 'https://github.com/DIEPREYECD/CMPUT-250-Project' },
    ],
    image: '/projects/streamer-university.png',
    status: 'Shipped',
    impact: [
      'Shipped a polished gold release with a multi-developer team.',
      'Built the branching narrative system with tunable stat outcomes.',
      'Integrated minigames into the progression loop.',
    ],
    whatIDid: [
      'Implemented the event-card system and stat deltas.',
      'Built minigame hooks and progression balancing.',
      'Coordinated asset integration and bug triage.',
    ],
    tradeoffs: 'Stuck to a 2D pipeline for reliable performance and fast iteration.',
  },

  {
    id: 'fairdraw',
    title: 'FairDraw',
    summary: 'Multi-role Android app for event lotteries — Firestore + QR flows.',
    description:
      'Built a multi-role Android application (Entrant / Organizer / Admin) supporting event creation, waitlists, and lottery-based selection. Integrated Firebase Firestore and Storage, implemented QR-based check-in and selection flows, and validated core user journeys with Espresso and JUnit tests.',
    tags: ['Mobile', 'Backend', 'Shipped', 'Team'],
    tech: ['Android (Java)', 'Firebase Firestore', 'Firebase Storage', 'Espresso', 'JUnit'],
    links: [{ label: 'GitHub', href: 'https://github.com/CMPUT301f25Orchid/Project' }],
    image: '/projects/fairdraw.png',
    status: 'Shipped',
    impact: [
      'Streamlined event lotteries with multi-role flows.',
      'Enabled QR-based check-in and selection workflows.',
      'Validated core journeys with automated tests.',
    ],
    whatIDid: [
      'Designed the Firestore schema for organizers, entrants, and admins.',
      'Built QR flows plus Firebase Storage integration.',
      'Wrote Espresso and JUnit tests for key paths.',
    ],
    tradeoffs: 'Core workflows first; push notifications and analytics were deferred.',
  },

  {
    id: 'codetrail',
    title: 'CodeTrail',
    summary: 'Mobile app that keeps coding learners accountable to their side projects.',
    description:
      'A mobile app for people who start side projects and quietly abandon them. CodeTrail tracks progress against the work you committed to and keeps you moving without the guilt-trip energy — hype-man, not drill sergeant. Built as a TypeScript mobile app with a small backend.',
    tags: ['Mobile', 'TypeScript', 'Solo'],
    tech: ['TypeScript', 'React Native', 'HTML5', 'Shell', 'CSS'],
    links: [{ label: 'GitHub', href: 'https://github.com/davephoenix360/codetrail' }],
    status: 'Building',
    impact: [
      'Designed the accountability loop and the progress model from scratch.',
      'Shipped a working TypeScript mobile app end to end.',
    ],
    whatIDid: [
      'Designed the core product model and the progress-tracking flow.',
      'Built the mobile client and its backend.',
    ],
    tradeoffs: 'Scope kept tight so the loop stays fast enough to be usable every day.',
  },

  {
    id: 'memorix-ai',
    title: 'MemorixAI',
    summary: 'AI flashcard platform — built the backend REST API on a 4-person team.',
    description:
      'An AI-powered flashcard web app that turns prompts or uploaded documents into personalised study material. Supports multi-modal input, interactive study games, and a chatbot assistant. I built the backend REST API and the LangChain pipeline behind a team of four.',
    tags: ['AI', 'Backend', 'Team'],
    tech: ['React', 'Next.js', 'TypeScript', 'LangChain', 'Firebase', 'REST API'],
    links: [{ label: 'GitHub', href: 'https://github.com/davephoenix360' }],
    status: 'Shipped',
    impact: [
      'Owned the backend REST API end to end for a 4-person team.',
      'Implemented the document-to-flashcard pipeline with LangChain.',
    ],
    whatIDid: [
      'Designed and built the REST API surface and its data contracts.',
      'Implemented the AI pipeline behind flashcard generation.',
      'Added multi-modal input handling.',
    ],
    tradeoffs: 'API-first so the frontend team could build against a stable contract.',
  },

  {
    id: 'ace-budget-ai',
    title: 'Ace Budget AI',
    summary: 'AI budget assistant — category breakdown and plain-language insights.',
    description:
      'A TypeScript budget assistant that reads your spending and tells you something useful about it. Deployed to Vercel, with the AI layer producing category-level insights instead of a wall of charts.',
    tags: ['TypeScript', 'AI', 'Deployed'],
    tech: ['TypeScript', 'React', 'Vercel', 'JavaScript', 'CSS'],
    links: [
      { label: 'Live', href: 'https://ace-budget-ai.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/davephoenix360/ace_budget_ai' },
    ],
    image: '/projects/ace-budget-ai.png',
    status: 'Live',
    impact: [
      'Shipped and deployed a working AI budget assistant.',
      'Kept the whole product TypeScript end to end.',
    ],
    whatIDid: ['Designed the app and built the AI insight layer.', 'Deployed to Vercel.'],
    tradeoffs: 'Single-stack TypeScript to keep the surface small.',
  },
];

export const projectTags = Array.from(new Set(projects.flatMap((project) => project.tags)));
