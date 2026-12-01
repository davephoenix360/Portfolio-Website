import { QUICK_COMMANDS } from '../terminal/commands';

/* ============================================================
   CommandBoard — tappable commands for the shell.

   Typing into a shell on a phone is bad: the on-screen keyboard
   covers half the viewport, and there is no way to discover what
   the shell can do without first knowing it can do things.

   So on small viewports the shell offers these instead of the raw
   prompt. Each button runs a real command through the same engine,
   so the output is identical to typing it — and each button also
   jumps the page to the relevant section, because on a phone the
   useful answer to "projects" is the projects section itself.

   The buttons are real <button>s: keyboard reachable, focus rings,
   and announced with a description.
   ============================================================ */

type Props = {
  /** Runs the command and shows its output in the shell. */
  onRun: (cmd: string) => void;
  /** Scroll the page to a section id. */
  onNavigate: (sectionId: string) => void;
};

/**
 * Which section a command relates to, so tapping it can also take
 * the reader to the content. Commands with no section stay in the
 * shell (the shell IS the answer for those).
 */
const COMMAND_SECTION: Record<string, string> = {
  whoami: 'about',
  projects: 'projects',
  experience: 'experience',
  skills: 'stack',
  repos: 'github',
  contact: 'contact',
  'cat nexstepper': 'projects',
};

const CommandBoard: React.FC<Props> = ({ onRun, onNavigate }) => {
  return (
    <div className="mt-3 border-t border-border pt-3">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wide2 text-textSubtle">
        tap a command
      </div>
      <div className="grid grid-cols-2 gap-2">
        {QUICK_COMMANDS.map((q) => (
          <button
            key={q.cmd}
            type="button"
            onClick={() => {
              onRun(q.cmd);
              const section = COMMAND_SECTION[q.cmd];
              if (section) onNavigate(section);
            }}
            title={q.desc}
            aria-label={`${q.cmd} — ${q.desc}`}
            className="flex min-h-[44px] items-center justify-between gap-2 rounded border border-border bg-surface/70 px-3 py-2 text-left font-mono text-[12px] text-accent transition active:border-accent active:bg-accent/15"
          >
            <span className="truncate">{q.label}</span>
            <span aria-hidden className="shrink-0 text-[10px] text-textSubtle">
              {COMMAND_SECTION[q.cmd] ? '↗' : '›'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CommandBoard;
