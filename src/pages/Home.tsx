import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { skillGroups } from '../data/skills';
import { repos } from '../data/repos';
import HeroTerminal from '../components/HeroTerminal';
import Panel from '../components/Panel';
import LanguageMarquee from '../components/LanguageMarquee';
import AnimeMarquee from '../components/AnimeMarquee';
import useIsCompact from '../hooks/useIsCompact';

/* ============================================================
   Home — a single scrolling shell.

   Every section is a terminal panel with a path in its title
   bar. The hero is a live shell you can type into. The rest is
   command output: `ls`, `cat`, `git log`, `top`.
   ============================================================ */

/* ============================================================
   Hero — identity block + the live shell.
   ============================================================ */
const Hero: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();

  return (
    <section id="top" className="section-shell gap-10 pb-16 pt-10 sm:pt-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
        {/* Identity */}
        <div className="flex min-w-0 flex-col justify-center gap-5">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/5 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wide2 text-accent sm:px-3">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {isCompact ? 'Open to work · May 2027' : profile.availability}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wide2 text-textMuted">
              {profile.location}
            </span>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 }}
          >
            <h1 className="font-display font-extrabold leading-[1.05] tracking-tighter text-text">
              <span className="block text-4xl text-accent text-glow sm:text-5xl">
                Diepreye
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-[2.75rem]">
                Charles-Daniel
              </span>
            </h1>
            {/* The `$ whoami --role` framing is desktop flavour — on a
                phone the shell below already prints the role, so the
                space goes to the name instead. */}
            <div className="mt-3 font-mono text-sm text-textMuted">
              {isCompact ? (
                <span className="text-text">{profile.role}</span>
              ) : (
                <>
                  <span className="text-accent">$</span> whoami --role
                  <br />
                  <span className="text-text">{profile.role}</span>
                </>
              )}
            </div>
            <div className="accent-rule" />
          </motion.div>

          {/* The pitch is long-form prose. On a phone it becomes a
              disclosure so the hero fits on one screen — the full
              text is one tap away instead of three screens of scroll. */}
          {isCompact ? (
            <details className="group rounded-lg border border-border bg-surface/40">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-[11px] uppercase tracking-wide2 text-accent">
                <span>read the pitch</span>
                <span
                  aria-hidden
                  className="text-textSubtle transition-transform group-open:rotate-90"
                >
                  ▸
                </span>
              </summary>
              <p className="border-t border-border px-4 py-3 text-sm leading-relaxed text-textMuted">
                {profile.pitch}
              </p>
            </details>
          ) : (
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="max-w-xl text-sm leading-relaxed text-textMuted sm:text-base"
            >
              {profile.pitch}
            </motion.p>
          )}

          {/* On a phone the command board below carries "projects" and
              "contact", so the CTA row would just be a duplicate. */}
          {!isCompact && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn-primary">
                ls ./projects
              </a>
              <a href="#contact" className="btn-ghost">
                contact
              </a>
            </motion.div>
          )}
        </div>

        {/* The live shell */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <HeroTerminal />
          {!isCompact && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wide2 text-textSubtle">
                try:
              </span>
              {['help', 'ls', 'cat nexstepper', 'whoami', 'contact'].map((c) => (
                <span key={c} className="cmd-chip">
                  {c}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

/* ============================================================
   About — `cat about.txt`
   ============================================================ */
const About: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="about" path="~/about" command="cat about.txt">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            <h2 className="section-title">Backend, systems, and the boring parts that matter.</h2>
            <div className="accent-rule" />
            <p className="text-sm leading-relaxed text-accentSoft">{profile.aboutShort}</p>

            {/* The long-form version is a wall of prose on a phone —
                it collapses to a tap. */}
            {isCompact ? (
              <details className="group rounded-lg border border-border bg-surface/40">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-[11px] uppercase tracking-wide2 text-accent">
                  <span>read the full story</span>
                  <span
                    aria-hidden
                    className="text-textSubtle transition-transform group-open:rotate-90"
                  >
                    ▸
                  </span>
                </summary>
                <div className="space-y-4 border-t border-border px-4 py-4 text-sm leading-relaxed text-textMuted">
                  {profile.aboutLong.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </details>
            ) : (
              <div className="space-y-4 text-sm leading-relaxed text-textMuted">
                {profile.aboutLong.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </div>

          {/* Now */}
          <div className="space-y-4">
            <div className="font-mono text-[10px] uppercase tracking-wide2 text-textSubtle">
              // currently
            </div>
            <ul className="space-y-2.5">
              {profile.currently.map((row) => (
                <li key={row.label} className="font-mono text-[13px]">
                  <span className="text-accent">{row.label.padEnd(9)}</span>
                  <span className="text-text">{row.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Projects — `ls ./projects`
   ============================================================ */
const Projects: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="projects" path="~/projects" command={`ls -la · ${projects.length} entries`}>
        <div className="mb-6">
          <h2 className="section-title">Things I built and shipped.</h2>
          <div className="accent-rule" />
          <p className="section-subtitle mt-4">
            Production apps, systems-level work, and a few things I&apos;m proud of
            even if they never made it past a hackathon.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={false}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className={`proj-card group ${project.featured ? 'md:col-span-2' : ''}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-textSubtle">
                      ~/projects/{project.id}
                    </span>
                    {project.status && (
                      <span className="pill-accent !text-[9px]">{project.status}</span>
                    )}
                  </div>
                  <h3 className="proj-title mt-1.5">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-textMuted">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* On a phone the detail bullets collapse behind a tap.
                  Nine projects x three bullets each is a lot of scroll
                  before the reader reaches the next section. */}
              {project.whatIDid && project.whatIDid.length > 0 && (
                <>
                  {isCompact ? (
                    <details className="group/details">
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 font-mono text-[11px] uppercase tracking-wide2 text-accent">
                        <span
                          aria-hidden
                          className="transition-transform group-open/details:rotate-90"
                        >
                          ▸
                        </span>
                        what i did
                      </summary>
                      <ul className="space-y-1.5 border-t border-border pt-3 text-[13px] text-text">
                        {project.whatIDid.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-accent">▸</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <ul className="space-y-1.5 text-[13px] text-text">
                      {project.whatIDid.map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-accent">▸</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>

              {project.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-3">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="-m-1.5 inline-flex items-center gap-1 rounded p-2 font-mono text-[11px] uppercase tracking-wide2 text-accent transition hover:bg-accent/10 hover:text-accentSoft"
                    >
                      {link.label} <span aria-hidden>↗</span>
                    </a>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Experience — `git log --author=diepreye`
   ============================================================ */
const Experience: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel
        id="experience"
        path="~/experience"
        command={`git log --author=diepreye · ${experiences.length} commits`}
      >
        <div className="mb-6">
          <h2 className="section-title">Where I&apos;ve worked.</h2>
          <div className="accent-rule" />
          <p className="section-subtitle mt-4">
            Recency-weighted. Internships, co-ops, and leadership — with the
            numbers left in.
          </p>
        </div>

        <div className="space-y-5">
          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${exp.role}-${i}`}
              initial={false}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="log-row"
            >
              <span className="log-marker" aria-hidden="true" />
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div>
                  <div className="font-display text-base font-bold text-text">
                    {exp.role}
                  </div>
                  <div className="mt-0.5 font-mono text-[13px] text-accent">
                    {exp.company}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-textSubtle">
                  {exp.period} · {exp.location}
                </div>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-textMuted">{exp.summary}</p>

              {/* On a phone the highlights collapse — some roles carry
                  five long bullets, which would bury every other role. */}
              {exp.highlights.length > 0 && (
                <>
                  {isCompact ? (
                    <details className="group/details">
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 font-mono text-[11px] uppercase tracking-wide2 text-accent">
                        <span
                          aria-hidden
                          className="transition-transform group-open/details:rotate-90"
                        >
                          ▸
                        </span>
                        {exp.highlights.length} highlights
                      </summary>
                      <ul className="space-y-1.5 border-t border-border pt-3 text-[13px] leading-relaxed text-text">
                        {exp.highlights.map((h, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-accent">▸</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-text">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-accent">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {exp.stack && exp.stack.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {exp.stack.map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Stack — `cat skills.txt` + language marquee
   ============================================================ */
const Stack: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="stack" path="~/stack" command="cat skills.txt">
        <div className="mb-6">
          <h2 className="section-title">The tools I reach for.</h2>
          <div className="accent-rule" />
          <p className="section-subtitle mt-4">
            Grouped by what they&apos;re for, not by how impressive they sound.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <div className="font-mono text-[10px] uppercase tracking-wide2 text-accent">
                {group.title}
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="font-mono text-[13px] text-textMuted">
                    <span className="text-textSubtle">·</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="tty-divider mt-10">
          <span>ls ./languages --all</span>
        </div>

        <p className="mt-6 text-sm text-textMuted">
          Every language I&apos;ve shipped something real in — from production
          backend services to game scripts and OS-level code.
        </p>

        <div className="mt-4">
          <LanguageMarquee />
        </div>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Repos — `gh repo list`
   ============================================================ */
const Repos: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="github" path="~/github" command="gh repo list --limit 12">
        <div className="mb-6">
          <h2 className="section-title">Public repositories.</h2>
          <div className="accent-rule" />
          <p className="section-subtitle mt-4">
            A slice of what&apos;s public — the ones that say something about
            how I work.
          </p>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {repos.map((repo, i) => (
            <motion.li
              key={repo.name}
              initial={false}
              whileInView={reducedMotion ? undefined : { opacity: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: i * 0.025 }}
            >
              <a
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-0.5 px-1 py-3 transition hover:bg-accent/5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:gap-y-1"
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-mono text-[13px] text-accent group-hover:text-accentSoft">
                    {repo.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wide2 text-textSubtle">
                    {repo.lang}
                  </span>
                </span>
                <span className="font-mono text-[11px] leading-relaxed text-textMuted">
                  {repo.note}
                </span>
                <span
                  className="ml-auto hidden font-mono text-[11px] text-textSubtle transition group-hover:text-accent sm:inline"
                  aria-hidden
                >
                  ↗
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Off-duty — anime marquee. Kept, because it's part of who
   he is — but framed as a side channel, not the main act.
   ============================================================ */
const OffDuty: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="watching" path="~/watching" command="ls ./animes --watched">
        <div className="mb-2">
          <h2 className="section-title">Off-duty.</h2>
          <div className="accent-rule" />
          <p className="section-subtitle mt-4">
            A small slice of the shelf. Drop me a rec — I&apos;m always looking
            for the next thing.
          </p>
        </div>

        <div className="mt-2">
          <AnimeMarquee />
        </div>

        {reducedMotion && (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-wide2 text-textSubtle">
            (animations paused — enable motion for the scrolling list)
          </p>
        )}
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Contact — `ping diepreye@dev`
   ============================================================ */
const Contact: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="contact" path="~/contact" command="ping diepreye@dev">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h2 className="section-title">
              Let&apos;s build something <span className="text-accent">solid</span>.
            </h2>
            <div className="accent-rule" />
            <p className="mt-4 text-sm leading-relaxed text-textMuted">
              Open to full-time SWE roles starting{' '}
              <span className="text-accent">May 2027</span>, interesting co-op
              and contract work, and anime recommendations. (The last one
              especially.)
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.emailPersonal}`} className="btn-primary">
                {profile.emailPersonal}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                Résumé <span aria-hidden>↗</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-2 gap-y-1">
              {profile.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-m-1 inline-flex items-center gap-1 rounded p-2 font-mono text-[11px] uppercase tracking-wide2 text-textMuted transition hover:text-accent"
                >
                  {social.label.replace('_', ' ')} <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Terminal transcript */}
          <div className="overflow-hidden rounded-lg border border-border bg-bg/60">
            <div className="tty-window-header">
              <span>// request.log</span>
              <span className="text-accent">2XX OK</span>
            </div>
            <pre className="overflow-x-auto px-4 py-4 font-mono text-[10px] leading-relaxed text-text sm:text-[12px]">{`GET /full-time-role
→ 200 OK
→ starts: May 2027
→ stack: C#/.NET, TypeScript, React

POST /intro
→ 202 Accepted
→ (he reads it)

GET /anime-recs
→ 200 OK
→ payload: [
    "Frieren",
    "Dungeon Meshi",
    "Bocchi the Rock!",
    "Mob Psycho 100"
  ]`}</pre>
          </div>
        </div>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Credentials — `cat honors.txt`
   ============================================================ */
const Credentials: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="section-shell"
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
    >
      <Panel id="credentials" path="~/credentials" command="cat honors.txt">
        <div className="mb-6">
          <h2 className="section-title">Credentials and awards.</h2>
          <div className="accent-rule" />
          <p className="section-subtitle mt-4">
            Scholarships, certifications, and the math competitions that got me
            here.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {profile.credentials.map((cred, i) => (
            <motion.li
              key={cred.title}
              initial={false}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="rounded-lg border border-border bg-surface/50 p-4 transition hover:border-accent/40"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 font-mono text-accent" aria-hidden>
                  ◆
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[13px] font-medium text-text">
                    {cred.title}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-textSubtle">
                    <span>{cred.issuer}</span>
                    {cred.detail && (
                      <>
                        <span aria-hidden>·</span>
                        <span className="text-accent/80">{cred.detail}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </Panel>
    </motion.section>
  );
};

/* ============================================================
   Home — single-page scroll
   ============================================================ */
const Home: React.FC = () => {
  return (
    <div className="relative z-10">
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Stack />
      <Repos />
      <Credentials />
      <OffDuty />
      <Contact />
    </div>
  );
};

export default Home;
