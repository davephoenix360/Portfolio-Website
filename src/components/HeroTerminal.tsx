import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  bootLines,
  runCommand,
  type TermLine,
  type TerminalContext,
} from '../terminal/commands';
import { profile } from '../data/profile';
import TerminalInput from './TerminalInput';
import CommandBoard from './CommandBoard';
import useIsCompact from '../hooks/useIsCompact';

/* ============================================================
   HeroTerminal — the live shell that opens the page.

   This is the primary terminal. The floating shell in
   Terminal.tsx is a secondary copy for jumping around the
   page; both drive the same command engine in src/terminal.

   Behaviour:
   - Boots with a typed line-by-line sequence.
   - Then accepts real commands (help, ls, cd, cat, ...).
   - `cd <section>` scrolls the page to that section.
   ============================================================ */

type Props = {
  /** Terminal height. */
  className?: string;
  /** Called when a command wants to open a URL. */
  onOpenUrl?: (href: string) => void;
};

const LINE_CLASS: Record<TermLine['kind'], string> = {
  echo: 'text-text',
  ok: 'text-accent',
  err: 'text-danger',
  dim: 'text-textMuted',
  accent: 'text-accent',
  raw: 'text-text',
  warn: 'text-warn',
  banner: 'text-accent text-[8px] leading-[1.2] sm:text-[10px] lg:text-[11px]',
};

const PROMPT = 'diepreyecd@dev';

const HeroTerminal: React.FC<Props> = ({ className = '', onOpenUrl }) => {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();
  const [lines, setLines] = useState<TermLine[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistIdx, setCmdHistIdx] = useState(-1);
  const [booting, setBooting] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* --- Boot sequence: reveal lines one at a time ---------------- */
  useEffect(() => {
    const boot = bootLines(isCompact);
    if (reducedMotion) {
      setLines(boot);
      setBooting(false);
      return;
    }
    let i = 0;
    // Mobile boots faster — the shell is a launcher there, not a
    // showpiece, and a slow reveal just delays the command board.
    const step = isCompact ? 45 : 110;
    const id = setInterval(() => {
      setLines(boot.slice(0, i + 1));
      i += 1;
      if (i >= boot.length) {
        clearInterval(id);
        setBooting(false);
      }
    }, step);
    return () => clearInterval(id);
  }, [reducedMotion, isCompact]);

  /* --- Keep the view pinned to the newest output ---------------- */
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const append = useCallback((newLines: TermLine[]) => {
    if (newLines.length === 0) return;
    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const navigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const ctx: TerminalContext = {
    navigate,
    openUrl: (href) => {
      if (onOpenUrl) {
        onOpenUrl(href);
        return;
      }
      if (href.startsWith('mailto:')) {
        window.location.href = href;
      } else {
        window.open(href, '_blank', 'noreferrer');
      }
    },
    clearScreen: () => setLines([]),
  };

  const submit = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      setLines((prev) => [...prev, { kind: 'echo', text: `${PROMPT}:~$ ${trimmed}` }]);
      if (!trimmed) return;

      setCmdHistory((prev) => (prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]));
      setCmdHistIdx(-1);
      append(runCommand(trimmed, ctx));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [append],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = cmdHistIdx < 0 ? cmdHistory.length - 1 : Math.max(0, cmdHistIdx - 1);
      setCmdHistIdx(next);
      setInput(cmdHistory[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistIdx < 0) return;
      const next = cmdHistIdx + 1;
      if (next >= cmdHistory.length) {
        setCmdHistIdx(-1);
        setInput('');
      } else {
        setCmdHistIdx(next);
        setInput(cmdHistory[next] ?? '');
      }
    }
  };

  return (
    <div
      className={`hero-term tty-box flex flex-col overflow-hidden rounded-lg border border-border bg-bg/90 ${className}`}
    >
      {/* Window chrome */}
      <div className="tty-window-header">
        <div className="flex items-center gap-2">
          <span className="text-accent">diepreyecd@dev</span>
          <span className="text-textSubtle">~</span>
          <span className="text-text">portfolio</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden normal-case tracking-normal text-textSubtle sm:inline">
            {profile.timezone}
          </span>
          <span className="hidden text-textSubtle sm:inline">·</span>
          <span className="text-accent">zsh</span>
        </div>
      </div>

      {/* Output */}
      <div
        ref={scrollRef}
        className={`overflow-y-auto px-4 py-3 font-mono leading-relaxed ${
          isCompact
            ? 'max-h-[240px] min-h-[104px] text-[12px]'
            : 'h-[320px] text-[12.5px] sm:h-[380px] sm:text-[13px]'
        }`}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className={`${LINE_CLASS[line.kind]} ${
              line.kind === 'banner'
                ? 'whitespace-pre'
                : 'whitespace-pre-wrap break-words'
            }`}
          >
            {line.text === '' ? '\u00a0' : line.text}
          </div>
        ))}

        {/* Live prompt — desktop and tablet only. On a phone the
            command board below replaces it. */}
        {!isCompact && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
              setInput('');
            }}
            className="mt-1 flex items-center gap-2"
          >
            <label htmlFor="hero-term-input" className="shrink-0 text-accent">
              {PROMPT}:~$
            </label>
            <div className="tty-prompt min-w-0 flex-1">
              <TerminalInput
                id="hero-term-input"
                value={input}
                onChange={setInput}
                onKeyDown={onKeyDown}
                disabled={booting}
                ariaLabel="Terminal command input"
                placeholder={booting ? '' : 'type a command…'}
                textClassName="font-mono text-[12.5px] leading-relaxed sm:text-[13px]"
              />
            </div>
          </form>
        )}
      </div>

      {/* On a phone the shell is driven by tappable commands rather
          than a keyboard. */}
      {isCompact && (
        <CommandBoard
          onRun={(cmd) => {
            submit(cmd);
            setInput('');
          }}
          onNavigate={navigate}
        />
      )}
    </div>
  );
};

export default HeroTerminal;
