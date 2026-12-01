export type SocialLink = {
  label: string;
  href: string;
};

export type Credential = {
  title: string;
  issuer: string;
  detail?: string;
  href?: string;
};

export type Profile = {
  name: string;
  /** What he actually goes by — LinkedIn: "Diepreye (David) Charles-Daniel" */
  preferredName: string;
  monogram: string;
  role: string;
  /** One-line role description for the terminal boot block. */
  tagline: string;
  /** Longer positioning sentence. */
  pitch: string;
  availability: string;
  location: string;
  timezone: string;
  emailPersonal: string;
  emailSchool: string;
  resumeUrl: string;
  siteUrl: string;
  aboutShort: string;
  aboutLong: string;
  /** Compact "right now" list — no emoji, just labels and values. */
  currently: { label: string; value: string }[];
  credentials: Credential[];
  socials: SocialLink[];
};

export const profile: Profile = {
  name: 'Diepreye Charles-Daniel',
  preferredName: 'David',
  monogram: 'DCD',

  role: 'Software Engineering Student · Backend / DevOps / Systems',

  tagline:
    'Final-year Software Engineering student at UAlberta. Interning at Dayforce on a C#/.NET API and a React client.',

  pitch:
    "Most of my day is reviewing, testing, and deploying — the code writes itself now, and the skill is knowing when it's wrong. I like typed contracts, query plans, and restore workflows that don't corrupt anything. The work is boring on a good day and essential on a bad one.",

  availability: 'Open to full-time roles · May 2027',

  location: 'Edmonton, Alberta, Canada',
  timezone: 'UTC−7',

  emailPersonal: 'davediepreye05@gmail.com',
  emailSchool: 'diepreye@ualberta.ca',

  resumeUrl: 'https://www.overleaf.com/read/xczvtpbcwddz#bb4705',
  siteUrl: 'https://diepreyecd.dev/',

  aboutShort:
    "Final-year Software Engineering student at the University of Alberta, graduating May 2027. DevOps / SWE intern at Dayforce on a C#/.NET API and a React client. Builder of Nexstepper, a production AI resume builder.",

  aboutLong:
    'I build the parts of a product that everyone else depends on. At Dayforce that means an ASP.NET Core API and a React client — typed contracts, test coverage, SQL inventory classification, and restore workflows that have to be safe the first time. Earlier, at GoodMorning.com, I built a REST discounts API against production PostgreSQL, a schema-difference checker that diffs live against dev and posts to Slack, and a Google Ratings ingestion pipeline on AWS and Google Cloud. I have also built and deployed Nexstepper, a production AI resume builder, and the backend REST API for MemorixAI.\n\nMy focus is backend and platform work: APIs, data migrations, CI/CD, and the automation that keeps teams moving. I like owning a feature end to end, and I like being the person who gets paged when something breaks — that is usually how you learn the most.',

  currently: [
    { label: 'building', value: 'Nexstepper v1 — ATS scoring + tailored variants' },
    { label: 'working', value: 'Dayforce — ASP.NET Core API + React client' },
    { label: 'reading', value: 'Designing Data-Intensive Applications' },
    { label: 'leading', value: 'BESA @ UAlberta — VP Academics' },
  ],

  credentials: [
    {
      title: "President's International Distinction Scholarship",
      issuer: 'University of Alberta',
      detail: '2022',
    },
    {
      title: 'Alberta Preserve Certificate (AGLC)',
      issuer: 'Alberta Proserve',
      detail: '2024 — 2029',
    },
    {
      title: '2nd Worldwide — Wits Mathematics Competition',
      issuer: 'University of the Witwatersrand',
      detail: '2021',
    },
    {
      title: 'Gold Medalist — International Mathematics Excellence Olympiad',
      issuer: 'IMECO',
      detail: '2020',
    },
    {
      title: 'Top 3 Teams — FIRST LEGO League, Nigeria',
      issuer: 'Coderina',
      detail: '2020',
    },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/davephoenix360' },
    { label: 'GitHub_School', href: 'https://github.com/DIEPREYECD' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/diepreyecd' },
  ],
};
