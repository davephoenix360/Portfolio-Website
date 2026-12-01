/* ============================================================
   Terminal command engine — shared by the hero shell and the
   floating shell so both speak the same language.

   Pure module: no React, no DOM. The caller supplies a context
   with navigate / openUrl / clearScreen and gets back lines.
   ============================================================ */

import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { skillGroups } from '../data/skills';
import { repos } from '../data/repos';

export type LineKind =
  | 'echo'
  | 'ok'
  | 'err'
  | 'dim'
  | 'accent'
  | 'raw'
  | 'warn'
  | 'banner';

export type TermLine = { kind: LineKind; text: string };

export type TerminalContext = {
  /** Scroll to a section id on the page. */
  navigate: (sectionId: string) => void;
  /** Open a URL in a new tab. */
  openUrl: (href: string) => void;
  /** Wipe the visible scrollback. */
  clearScreen: () => void;
};

export type Section = {
  id: string;
  path: string;
  label: string;
};

export const SECTIONS: Section[] = [
  { id: 'top', path: '~', label: 'home' },
  { id: 'about', path: '~/about', label: 'about' },
  { id: 'projects', path: '~/projects', label: 'projects' },
  { id: 'experience', path: '~/experience', label: 'experience' },
  { id: 'stack', path: '~/stack', label: 'stack' },
  { id: 'github', path: '~/github', label: 'github' },
  { id: 'credentials', path: '~/credentials', label: 'credentials' },
  { id: 'contact', path: '~/contact', label: 'contact' },
];

export type QuickCommand = {
  /** The command that runs. */
  cmd: string;
  /** Label on the button. */
  label: string;
  /** One-line explanation for the button's tooltip / aria-label. */
  desc: string;
};

/**
 * The curated set of commands offered as tappable buttons.
 *
 * On a phone, typing into a shell is a chore — you get a keyboard
 * covering half the screen and no way to discover what is available.
 * So on small viewports the shell shows these instead of (or alongside)
 * the raw prompt, and each one runs a real command.
 *
 * These are the commands that actually answer "who is this person?"
 * for someone who lands on a phone: what they built, where they've
 * worked, what they use, and how to reach them.
 */
export const QUICK_COMMANDS: QuickCommand[] = [
  { cmd: 'whoami', label: 'whoami', desc: 'who is running this' },
  { cmd: 'projects', label: 'projects', desc: 'shipped work' },
  { cmd: 'experience', label: 'experience', desc: 'work history' },
  { cmd: 'skills', label: 'skills', desc: 'the toolchain' },
  { cmd: 'repos', label: 'repos', desc: 'public repositories' },
  { cmd: 'contact', label: 'contact', desc: 'how to reach me' },
  { cmd: 'cat nexstepper', label: 'cat nexstepper', desc: 'the flagship build' },
  { cmd: 'neofetch', label: 'neofetch', desc: 'system info' },
];

export const HELP: { cmd: string; desc: string }[] = [
  { cmd: 'help', desc: 'list every command' },
  { cmd: 'ls', desc: 'list directories on this page' },
  { cmd: 'cd <dir>', desc: 'jump to a section' },
  { cmd: 'pwd', desc: 'print working directory' },
  { cmd: 'whoami', desc: 'who is running this' },
  { cmd: 'neofetch', desc: 'system info + ascii banner' },
  { cmd: 'skills', desc: 'dump the skill index' },
  { cmd: 'projects', desc: 'list shipped work' },
  { cmd: 'cat <file>', desc: 'read a file (try: cat nexstepper)' },
  { cmd: 'experience', desc: 'print the work history' },
  { cmd: 'repos', desc: 'list public repositories' },
  { cmd: 'contact', desc: 'show how to reach me' },
  { cmd: 'github | linkedin | email', desc: 'open a link' },
  { cmd: 'resume', desc: 'open the resume' },
  { cmd: 'date', desc: 'current date and time' },
  { cmd: 'echo <text>', desc: 'echo back' },
  { cmd: 'clear', desc: 'clear the screen' },
  { cmd: 'exit', desc: '(there is no exit)' },
];

const PROJECT_BY_KEY: Record<string, (typeof projects)[number]> = projects.reduce(
  (acc, p) => {
    acc[p.id] = p;
    acc[p.title.toLowerCase()] = p;
    return acc;
  },
  {} as Record<string, (typeof projects)[number]>,
);

/* Files `cat` understands beyond the project list. */
const FILES: Record<string, () => TermLine[]> = {
  about: () => [
    { kind: 'accent', text: '  about.txt' },
    { kind: 'echo', text: `  ${profile.aboutShort}` },
    { kind: 'dim', text: '' },
    { kind: 'echo', text: `  ${profile.aboutLong}` },
    { kind: 'dim', text: '' },
    { kind: 'dim', text: '  try: cat skills.txt   cat experience.log   cat projects/' },
    { kind: 'dim', text: '' },
  ],
  skills: () => [
    { kind: 'accent', text: '  skills.txt' },
    ...skillGroups.flatMap((g) => [
      { kind: 'dim' as const, text: `  ${g.title.toLowerCase()}:` },
      { kind: 'echo' as const, text: `    ${g.items.join(' · ')}` },
    ]),
    { kind: 'dim', text: '' },
  ],
  experience: () => [
    { kind: 'accent', text: '  experience.log' },
    ...experiences.flatMap((e) => [
      { kind: 'ok' as const, text: `  [${e.period}] ${e.role}` },
      { kind: 'echo' as const, text: `     ${e.company} · ${e.location}` },
      { kind: 'dim' as const, text: `     ${e.summary}` },
      { kind: 'dim' as const, text: '' },
    ]),
  ],
  contact: () => [
    { kind: 'accent', text: '  contact.json' },
    { kind: 'echo', text: `  email     ${profile.emailPersonal}` },
    { kind: 'echo', text: `  github    github.com/davephoenix360` },
    { kind: 'echo', text: `  linkedin  linkedin.com/in/diepreyecd` },
    { kind: 'echo', text: `  site      ${profile.siteUrl.replace('https://', '')}` },
    { kind: 'dim', text: '' },
    { kind: 'dim', text: '  best reach: email. replies usually within 24h.' },
    { kind: 'dim', text: '' },
  ],
  resume: () => [
    { kind: 'accent', text: '  resume.pdf' },
    { kind: 'echo', text: '  one page. open it with `resume`.' },
    { kind: 'dim', text: '' },
  ],
  'readme.md': () => [
    { kind: 'accent', text: '  README.md' },
    { kind: 'echo', text: `  ${profile.name} — ${profile.role}` },
    { kind: 'echo', text: `  ${profile.tagline}` },
    { kind: 'dim', text: '' },
    { kind: 'dim', text: '  commands: help · ls · cat · cd · whoami · contact' },
    { kind: 'dim', text: '' },
  ],
};

/* The block-letter banner — same hand-drawn style as the GitHub profile. */
export const BANNER = [
  '█████  █████  █████  ████   ████   █████  █   █  █████',
  '█   █    █    █      █   █  █   █  █      █   █  █    ',
  '█   █    █    ████   ████   ████   ████    ███   ████ ',
  '█   █    █    █      █      █  █   █         █   █    ',
  '█████  █████  █████  █      █   █  █████     █   █████',
];

const pad = (s: string, n: number) => (s.length >= n ? s : s + ' '.repeat(n - s.length));

/**
 * Run one command line.
 * Returns the lines to print. Side effects go through `ctx`.
 */
export function runCommand(raw: string, ctx: TerminalContext): TermLine[] {
  const line = raw.trim();
  if (!line) return [];

  const [cmd, ...rest] = line.split(/\s+/);
  const arg = rest.join(' ').trim();
  const argLower = arg.toLowerCase();
  const out: TermLine[] = [];

  switch (cmd.toLowerCase()) {
    case 'help':
    case '?': {
      out.push({ kind: 'dim', text: '' });
      out.push({ kind: 'accent', text: '  available commands:' });
      for (const { cmd: c, desc } of HELP) {
        out.push({ kind: 'echo', text: `    ${pad(c, 22)}${desc}` });
      }
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'ls': {
      out.push({ kind: 'dim', text: '' });
      out.push({ kind: 'dim', text: '  drwxr-xr-x   diepreyecd  staff' });
      const counts: Record<string, string> = {
        top: `${profile.name.split(' ')[0].toLowerCase()}/`,
        about: 'about.txt',
        projects: `${projects.length} projects`,
        experience: `${experiences.length} roles`,
        stack: `${skillGroups.length} groups`,
        contact: 'contact.json',
      };
      for (const s of SECTIONS) {
        out.push({
          kind: s.id === 'top' ? 'accent' : 'echo',
          text: `  drwxr-xr-x   ${pad(counts[s.id], 28)}${s.path}`,
        });
      }
      out.push({ kind: 'dim', text: '' });
      out.push({ kind: 'dim', text: '  try: cd projects   cat nexstepper' });
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'cd': {
      if (!arg) {
        out.push({ kind: 'err', text: 'cd: missing operand' });
        out.push({ kind: 'dim', text: '  try: ls' });
        break;
      }
      const target = SECTIONS.find(
        (s) => s.id === argLower || s.path === argLower || s.label === argLower,
      );
      if (target) {
        out.push({ kind: 'ok', text: `→ ${target.path}` });
        ctx.navigate(target.id);
      } else {
        out.push({ kind: 'err', text: `cd: no such directory: ${arg}` });
        out.push({ kind: 'dim', text: '  try: ls' });
      }
      break;
    }

    case 'pwd':
      out.push({ kind: 'echo', text: '~/portfolio' });
      break;

    case 'whoami': {
      out.push({ kind: 'dim', text: '' });
      out.push({ kind: 'accent', text: `  ${profile.name}` });
      out.push({ kind: 'echo', text: `  ${profile.role}` });
      out.push({ kind: 'echo', text: `  ${profile.location}` });
      out.push({ kind: 'echo', text: `  ${profile.emailPersonal}` });
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'neofetch': {
      out.push({ kind: 'accent', text: `  ${profile.name} — ${profile.role}` });
      out.push({ kind: 'dim', text: '' });
      const rows: [string, string][] = [
        ['OS', 'University of Alberta — Linux'],
        ['ROLE', 'DevOps / Software Engineering Intern @ Dayforce'],
        ['STACK', 'C#/.NET · TypeScript · React · PostgreSQL'],
        ['EXPERIENCE', `${experiences.length} roles · 4 years shipping`],
        ['SHIPPED', `${projects.length} projects · 35 public repos`],
        ['LOCATION', `${profile.location} (${profile.timezone})`],
        ['STATUS', profile.availability],
      ];
      for (const [k, v] of rows) {
        out.push({ kind: 'accent', text: `  ${pad(k, 12)}` });
        out.push({ kind: 'echo', text: `  ${v}` });
      }
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'skills': {
      out.push({ kind: 'dim', text: '' });
      for (const g of skillGroups) {
        out.push({ kind: 'accent', text: `  ${g.title}` });
        out.push({ kind: 'echo', text: `    ${g.items.join(' · ')}` });
      }
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'projects': {
      out.push({ kind: 'dim', text: '' });
      for (const p of projects) {
        out.push({
          kind: 'echo',
          text: `  ${pad(p.id, 16)}${pad(p.status ?? 'active', 11)}${p.summary}`,
        });
      }
      out.push({ kind: 'dim', text: '' });
      out.push({ kind: 'dim', text: '  try: cat nexstepper' });
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'repos': {
      out.push({ kind: 'dim', text: '' });
      for (const r of repos) {
        out.push({
          kind: 'echo',
          text: `  ${pad(r.name, 36)}${pad(r.lang, 12)}${r.note}`,
        });
      }
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'experience': {
      out.push(...FILES.experience());
      break;
    }

    case 'cat': {
      if (!arg) {
        out.push({ kind: 'err', text: 'cat: missing file operand' });
        out.push({ kind: 'dim', text: '  try: ls   or   cat nexstepper' });
        break;
      }
      const key = argLower.replace(/^\.\//, '').replace(/\..*$/, '') || argLower;
      const file = FILES[key];
      if (file) {
        out.push(...file());
        break;
      }
      const p = PROJECT_BY_KEY[key] ?? PROJECT_BY_KEY[argLower];
      if (!p) {
        out.push({ kind: 'err', text: `cat: ${arg}: no such file` });
        out.push({ kind: 'dim', text: '  try: projects   or   ls' });
        break;
      }
      out.push({ kind: 'dim', text: '' });
      out.push({ kind: 'accent', text: `  ── ${p.title} ──` });
      out.push({ kind: 'echo', text: `  ${p.summary}` });
      out.push({ kind: 'dim', text: `  status: ${p.status ?? 'active'}  ·  tags: ${p.tags.join(', ')}` });
      out.push({ kind: 'dim', text: `  tech:   ${p.tech.join(', ')}` });
      if (p.whatIDid?.length) {
        out.push({ kind: 'echo', text: '  what i did:' });
        for (const item of p.whatIDid) {
          out.push({ kind: 'echo', text: `    ▸ ${item}` });
        }
      }
      if (p.links.length) {
        out.push({ kind: 'dim', text: '  links:' });
        for (const l of p.links) {
          out.push({ kind: 'accent', text: `    ${l.label}: ${l.href}` });
        }
      }
      out.push({ kind: 'dim', text: '' });
      break;
    }

    case 'contact': {
      out.push(...FILES.contact());
      break;
    }

    case 'github': {
      ctx.openUrl(profile.socials.find((s) => s.label === 'GitHub')?.href ?? 'https://github.com/davephoenix360');
      out.push({ kind: 'ok', text: '→ opening github' });
      break;
    }

    case 'linkedin': {
      ctx.openUrl(profile.socials.find((s) => s.label === 'LinkedIn')?.href ?? 'https://linkedin.com/in/diepreyecd');
      out.push({ kind: 'ok', text: '→ opening linkedin' });
      break;
    }

    case 'email':
    case 'mail': {
      ctx.openUrl(`mailto:${profile.emailPersonal}`);
      out.push({ kind: 'ok', text: '→ opening mail client' });
      break;
    }

    case 'resume':
    case 'cv': {
      ctx.openUrl(profile.resumeUrl);
      out.push({ kind: 'ok', text: '→ opening resume' });
      break;
    }

    case 'date':
      out.push({ kind: 'echo', text: `  ${new Date().toString()}` });
      break;

    case 'echo':
      out.push({ kind: 'echo', text: `  ${arg}` });
      break;

    case 'clear':
    case 'cls':
      ctx.clearScreen();
      break;

    case 'exit':
    case 'quit':
    case 'logout':
      out.push({ kind: 'dim', text: 'there is no exit. only more content.' });
      out.push({ kind: 'dim', text: '(scroll down instead)' });
      break;

    case 'sudo':
      out.push({ kind: 'err', text: 'Permission denied: nice try.' });
      break;

    case 'vim':
    case 'emacs':
    case 'nano':
      out.push({ kind: 'err', text: 'this is a portfolio, not a development environment.' });
      out.push({ kind: 'dim', text: '  (try `cat nexstepper` instead)' });
      break;

    case 'rm':
      out.push({ kind: 'err', text: "rm: not removing anything on someone else's portfolio." });
      break;

    case 'man':
      out.push(
        arg
          ? { kind: 'dim', text: `no man page for "${arg}". try: help` }
          : { kind: 'dim', text: 'what manual page do you want?' },
      );
      break;

    case 'hire':
    case 'job':
      ctx.navigate('contact');
      out.push({ kind: 'ok', text: '→ contact' });
      break;

    default:
      out.push({ kind: 'err', text: `${cmd}: command not found` });
      out.push({ kind: 'dim', text: '  type "help" for a list of commands' });
  }

  return out;
}

/**
 * The boot sequence printed when a shell first opens.
 *
 * `compact` is the mobile variant: it drops the mount log and the
 * banner, because on a phone the shell is only a launcher for the
 * command board below it — the reader needs the identity line, not
 * a scrollback of fake setup.
 */
export function bootLines(compact = false): TermLine[] {
  if (compact) {
    return [
      { kind: 'ok', text: `  ${profile.name}` },
      { kind: 'echo', text: `  ${profile.role}` },
      { kind: 'dim', text: '' },
      { kind: 'dim', text: '  pick a command below to explore.' },
      { kind: 'dim', text: '' },
    ];
  }

  return [
    { kind: 'dim', text: '  last login: Mon Dec  1 09:14:22 2026 from 24.19.42.7' },
    { kind: 'dim', text: '  loading profile ....................... done' },
    { kind: 'dim', text: '  mounting ~/projects ................... done' },
    { kind: 'dim', text: '  mounting ~/experience ................. done' },
    { kind: 'dim', text: '  indexing skills ........................ done' },
    { kind: 'dim', text: '' },
    ...BANNER.map((b) => ({ kind: 'banner' as const, text: `  ${b}` })),
    { kind: 'dim', text: '' },
    { kind: 'ok', text: `  ${profile.name}` },
    { kind: 'echo', text: `  ${profile.role}` },
    { kind: 'echo', text: `  ${profile.tagline}` },
    { kind: 'dim', text: '' },
    { kind: 'dim', text: '  type "help" for commands · "ls" for sections · "cat nexstepper"' },
    { kind: 'dim', text: '' },
  ];
}
