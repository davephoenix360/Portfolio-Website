# portfolio-website — OpenCode Agent Context

This file is read by OpenCode automatically when started in this directory. It tells the coding agent how to behave in this repo.

## What This Project Is

A **single-page, terminal-first portfolio site** for **Diepreye Charles-Daniel (DiepreyeCD / davephoenix360)**. Optimized for GitHub Pages hosting with a custom domain (`diepreyecd.dev`).

The whole page reads as one shell session: a status bar, a path-style nav, a live terminal in the hero, and every content section framed as a terminal window with a path in its title bar.

## Stack

- Vite 5 + React 18 + TypeScript 5 (strict)
- Tailwind CSS 3 (utility-first styling)
- Framer Motion 11 (animations)
- ESLint + Prettier (linting/formatting)

**No router.** It is one scrolling page with anchor links — don't add React Router.
**No 3D.** Three.js / react-three-fiber are not installed.
**No music player.** The Spotify embed was removed in the 2026-12 redesign; don't reintroduce it without asking.

## File Layout

```
portfolio-website/
├── index.html                 # Vite entry
├── package.json
├── vite.config.ts
├── tailwind.config.ts         # Palette lives here
├── tsconfig.json
├── postcss.config.js
├── .eslintrc.cjs
├── .prettierrc
├── public/
│   ├── CNAME                  # Custom domain for GH Pages
│   ├── anime/                 # Anime logo images for the marquee
│   ├── assets/                # Static images, PDFs, resume placeholder
│   └── projects/              # Project screenshots
└── src/
    ├── data/                  # Single source of truth for all content
    │   ├── profile.ts         # Identity, pitch, credentials, socials
    │   ├── projects.ts        # Shipped work
    │   ├── experience.ts      # Roles, leadership, metrics
    │   ├── skills.ts          # Skill groups + language list
    │   ├── repos.ts           # Public GitHub repos
    │   └── animes.ts          # Anime marquee entries
    ├── terminal/
    │   └── commands.ts        # Shell command engine — pure, no React
    ├── hooks/
    │   └── useIsCompact.ts    # <768px = the compact/mobile experience
    ├── components/
    │   ├── HeroTerminal.tsx   # The live shell in the hero
    │   ├── Terminal.tsx       # Floating shell modal (desktop only)
    │   ├── TerminalInput.tsx  # Prompt line (real block caret)
    │   ├── CommandBoard.tsx   # Tappable commands (compact widths)
    │   ├── Panel.tsx          # Terminal-window chrome for sections
    │   ├── Navbar.tsx         # Path-bar nav + mobile sheet
    │   ├── TTYBar.tsx         # Top status strip
    │   ├── Footer.tsx
    │   └── Marquee.tsx / LanguageMarquee.tsx / AnimeMarquee.tsx
    ├── pages/Home.tsx         # All sections
    ├── App.tsx
    └── main.tsx
```

## The Terminal Engine

`src/terminal/commands.ts` is the single source of truth for what the shell can do. Both `HeroTerminal.tsx` and `Terminal.tsx` drive it.

- `runCommand(raw, ctx)` → returns `TermLine[]`; side effects (scroll to section, open URL, clear) go through `ctx`
- `bootLines()` → the typed boot sequence
- `SECTIONS` → the id/path/label of every panel; the shell's `cd` and the page nav both use it

**To add a command:** add a case to `runCommand`, an entry to `HELP`, and (if it's a page target) a `SECTIONS` row. Both shells pick it up automatically.

## Architecture Rules

### DO

- Use Tailwind utility classes — keep CSS-in-JS / inline styles minimal
- Put page-specific data in `src/data/` (single source of truth)
- Use Framer Motion for animations (already a dep)
- Add new content sections in `src/pages/Home.tsx`, wrapped in `<Panel path="~/x" command="...">` — and give the `Panel` an `id`, or the nav links and the shell's `cd` will not find it
- Respect `prefers-reduced-motion` for anything that animates
- Test Lighthouse score locally before committing
- Verify **0px horizontal overflow** and **≥32px tap targets** at 375/390/412px before committing

### DON'T

- Don't add new heavy runtime dependencies without justification (Lighthouse matters)
- Don't add state management libraries (Zustand, Redux, etc.) — this site is simple enough with React state
- Don't add a backend — pure static site
- Don't add analytics/tracking without explicit user approval
- Don't add a router — this is a single-page anchor-scroll site
- Don't bump major React/Vite versions without a clean test pass
- Don't fake the terminal caret — the block caret is the browser's real caret via `caret-shape: block`

## The Compact (Mobile) Experience

Below 768px the site is a **different interface**, not a squeezed desktop one.
`src/hooks/useIsCompact.ts` is the switch — it drives the layout differences.

- **The shell is a command board, not a prompt.** Typing a shell command on a
  phone means an on-screen keyboard over half the screen and no way to
  discover what is available. Below 768px the hero shows `CommandBoard` —
  tappable buttons that run real commands (`whoami`, `projects`,
  `experience`, `skills`, `repos`, `contact`, `cat nexstepper`, `neofetch`)
  through the same engine, and also jump to the matching section.
- **Long content collapses.** The pitch, the full About prose, each project's
  "what I did" bullets, and each role's highlights sit behind a `<details>`
  disclosure. Nine projects × three bullets is a lot of scroll before the
  reader reaches the next section.
- **Duplicated chrome is dropped.** The CTA row and the floating shell button
  are redundant on touch widths — the command board already carries
  "projects" and "contact", and a floating button lands on top of it.
- **Density tightens.** Section gaps, panel padding and the boot sequence
  all shrink. `bootLines(true)` is the compact boot — no mount log, no banner.

**Apply when:** adding a section or component — decide what it looks like
below 768px, not just above it.

## Commands

```bash
# Install
npm install

# Dev
npm run dev                   # Vite dev server (HMR)

# Lint
npm run lint                  # ESLint, --max-warnings=0

# Build
npm run build                 # tsc -b && vite build → dist/

# Preview production build
npm run preview               # Serve dist/ locally

# Typecheck
npx tsc -b
```

## Styling Conventions

- Tailwind utility classes (no custom CSS unless absolutely needed)
- Responsive-first: mobile breakpoints (sm/md/lg) — start from mobile
- Color palette: defined in `tailwind.config.ts` (extend the theme)
- Avoid inline styles except for dynamic values (e.g., transform from state)
- Palette is **phosphor green on near-black** — `#39FF14` is the only chromatic colour, and it matches the green on the GitHub profile README so both properties read as one brand. The old gold accent is gone; use `accent` / `accentSoft` / `accentInk` / `accentDim`.
- Section headings and the site name use JetBrains Mono (`.font-display`); long-form prose uses Inter

## Common Tasks

| Task | Approach |
|---|---|
| Add a project | Edit `src/data/projects.ts` |
| Update experience | Edit `src/data/experience.ts` |
| Update skills | Edit `src/data/skills.ts` |
| Update bio/credentials | Edit `src/data/profile.ts` |
| Add a public repo to the listing | Edit `src/data/repos.ts` |
| Add a shell command | Edit `src/terminal/commands.ts` |
| Add a content section | Add to `src/pages/Home.tsx` inside a `<Panel>` |
| Add animation | Use Framer Motion (`motion.div`, etc.) |

## Anti-Patterns

- Don't commit `node_modules/` or `dist/` (already in `.gitignore`)
- Don't commit `output/` — local QA screenshots and audit scripts (already in `.gitignore`)
- Don't introduce styled-components or emotion (we use Tailwind)
- Don't add a service worker / PWA config without checking with user
- Don't let a fixed-width ASCII banner overflow narrow phones — the boot banner is scaled down at small breakpoints for exactly this reason

## Current Status (2026-12-01)

- Full redesign to a terminal-first, phosphor-green single page. Live shell in the hero, every section as a terminal panel.
- Content refreshed from LinkedIn + GitHub (real metrics: 23%→46% coverage, 1010ms→400ms query, 42 tables/4 procedures/9 views removed).
- Removed the Spotify music player and the fun-facts/emoji blocks.
- Compact (sub-768px) experience: tappable command board instead of a typed prompt, collapsed long-form content, tighter density.
- Fixed: sections had no `id`, so every nav anchor and the shell's `cd` silently did nothing.
- Verified: 0px horizontal overflow and no sub-32px tap targets at 375 / 390 / 412 / 768 / 1280px.
- Live at `https://diepreyecd.dev/`

## Reference

- `README.md` in repo root — quickstart + structure
- `dist/` — last build output (regenerated on `npm run build`)
- Vault: `Projects/portfolio-website.md` — broader project context
