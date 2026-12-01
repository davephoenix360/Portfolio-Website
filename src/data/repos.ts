export type Repo = {
  name: string;
  lang: string;
  note: string;
  href: string;
};

/**
 * A curated slice of the public repositories — the ones that
 * actually say something about how I work rather than the
 * one-off exercise repos.
 */
export const repos: Repo[] = [
  {
    name: 'nexstepper',
    lang: 'TypeScript',
    note: 'production AI resume builder',
    href: 'https://github.com/davephoenix360/nexstepper',
  },
  {
    name: 'dragonshell-f25',
    lang: 'C',
    note: 'custom unix shell — jobs, pipelines',
    href: 'https://github.com/DIEPREYECD/dragonshell-f25-DIEPREYECD',
  },
  {
    name: 'assignment2-mapreduce',
    lang: 'C',
    note: 'threadpool + distributed execution',
    href: 'https://github.com/DIEPREYECD/assignment2-mapreduce-DIEPREYECD',
  },
  {
    name: 'assignment3-filesystem',
    lang: 'C',
    note: 'filesystem simulation',
    href: 'https://github.com/DIEPREYECD/assignment3-filesystem-DIEPREYECD',
  },
  {
    name: 'CMPUT-379',
    lang: 'C',
    note: 'OS primitives — concurrency, virtual memory',
    href: 'https://github.com/DIEPREYECD/CMPUT-379',
  },
  {
    name: 'CMPUT-250-Project',
    lang: 'ASP.NET',
    note: 'streamer university — unity game',
    href: 'https://github.com/DIEPREYECD/CMPUT-250-Project',
  },
  {
    name: 'codetrail',
    lang: 'TypeScript',
    note: 'mobile app — side-project accountability',
    href: 'https://github.com/davephoenix360/codetrail',
  },
  {
    name: 'x_tools',
    lang: 'Rust',
    note: 'typescript + rust tooling experiments',
    href: 'https://github.com/davephoenix360/x_tools',
  },
  {
    name: 'meeting-assistant',
    lang: 'Python',
    note: 'meeting notes pipeline',
    href: 'https://github.com/davephoenix360/meeting-assistant',
  },
  {
    name: 'resolver-automation',
    lang: 'HTML',
    note: 'selenium + junit5 test engineering',
    href: 'https://github.com/davephoenix360/resolver-automation-challenge',
  },
  {
    name: 'ece421-assignment-4',
    lang: 'Rust',
    note: 'systems coursework in rust',
    href: 'https://github.com/DIEPREYECD/ece421-assignment-4',
  },
  {
    name: 'resnet-ece447',
    lang: 'Python',
    note: 'resnet — deep learning project',
    href: 'https://github.com/DIEPREYECD/resnet-ece447-project',
  },
];
