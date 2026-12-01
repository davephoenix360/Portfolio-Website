export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'C', 'SQL', 'Bash', 'Rust', 'Java'],
  },

  {
    title: 'Backend & Systems',
    items: [
      'ASP.NET Core',
      '.NET',
      'Node.js',
      'REST API design',
      'PostgreSQL',
      'Microsoft SQL Server',
      'MySQL',
      'Linux',
      'Concurrency & synchronization',
      'Operating systems',
    ],
  },

  {
    title: 'AI / ML',
    items: [
      'OpenAI / Groq APIs',
      'LangChain',
      'Retrieval-Augmented Generation (RAG)',
      'Hugging Face Transformers',
      'PyTorch',
      'scikit-learn',
      'Pandas / NumPy',
    ],
  },

  {
    title: 'Frontend & Mobile',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Android (Java)',
      'Unity',
      'C#',
    ],
  },

  {
    title: 'Cloud, DevOps & Tooling',
    items: [
      'AWS',
      'AWS Lambda',
      'Google Cloud',
      'Firebase (Firestore, Storage)',
      'Docker',
      'Git & GitHub',
      'GitHub Actions',
      'CI/CD pipelines',
      'Vercel',
      'Linux',
    ],
  },

  {
    title: 'Testing & Quality',
    items: [
      'Unit testing',
      'Integration testing',
      'Espresso',
      'JUnit',
      'Selenium',
      'Test automation',
    ],
  },
];

/* ============================================================
   Flat list of languages — used by the stats marquee.
   Order is roughly "most-used → least-used". Duplicate-friendly.
   ============================================================ */
export const languages: string[] = [
  'TypeScript',
  'C#',
  'C',
  'Python',
  'JavaScript',
  'SQL',
  'Bash',
  'Rust',
  'Java',
  'HTML / CSS',
  'MaxScript',
];
