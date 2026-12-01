import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { runCommand, type TermLine, type TerminalContext } from '../terminal/commands';
import TerminalInput from './TerminalInput';

/* ============================================================
   Terminal — the floating shell.

   The hero has a terminal you can type into. This is the
   second copy: a docked launcher that opens the same shell in a
   modal, for jumping around the page from anywhere.

   Both drive the same command engine in src/terminal/commands.ts,
   so a command behaves identically in either.
   ============================================================ */

type Line = TermLine & { id: number };

const LINE_CLASS: Record<TermLine['kind'], string> = {
  echo: 'tty-out-echo',
  ok: 'tty-out-ok',
  err: 'tty-out-err',
  dim: 'tty-out-dim',
  accent: 'tty-out-accent',
  raw: 'tty-out-echo',
  warn: 'tty-out-warn',
  banner: 'tty-out-accent whitespace-pre text-[8px] leading-[1.2] sm:text-[10px]',
};

const PROMPT = 'diepreyecd@dev';

const Terminal: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Line[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistIdx, setCmdHistIdx] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineIdRef = useRef(0);

  // Auto-scroll output to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const append = useCallback((newLines: TermLine[]) => {
    if (newLines.length === 0) return;
    setHistory((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: ++lineIdRef.current })),
    ]);
  }, []);

  const navigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setOpen(false);
    }
  }, []);

  const ctx: TerminalContext = {
    navigate,
    openUrl: (href) => {
      if (href.startsWith('mailto:')) {
        window.location.href = href;
      } else {
        window.open(href, '_blank', 'noreferrer');
      }
    },
    clearScreen: () => setHistory([]),
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const line = input.trim();
    setHistory((prev) => [
      ...prev,
      { id: ++lineIdRef.current, kind: 'echo', text: `${PROMPT}:~$ ${line}` },
    ]);
    setInput('');
    if (!line) return;

    setCmdHistory((prev) => (prev[prev.length - 1] === line ? prev : [...prev, line]));
    setCmdHistIdx(-1);
    append(runCommand(line, ctx));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const newIdx = cmdHistIdx < 0 ? cmdHistory.length - 1 : Math.max(0, cmdHistIdx - 1);
      setCmdHistIdx(newIdx);
      setInput(cmdHistory[newIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdHistIdx < 0) return;
      const newIdx = cmdHistIdx + 1;
      if (newIdx >= cmdHistory.length) {
        setCmdHistIdx(-1);
        setInput('');
      } else {
        setCmdHistIdx(newIdx);
        setInput(cmdHistory[newIdx] ?? '');
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  // Mouse-down on the backdrop closes
  const onBackdropMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) setOpen(false);
  };

  return (
    <>
      {/* Floating launcher — docked bottom-right.
          Hidden below lg: on touch-first widths the hero shell
          already offers a command board, and a floating button
          would sit on top of it. */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close terminal' : 'Open terminal'}
        className={`fixed bottom-4 right-4 z-40 hidden items-center gap-2 rounded-md border border-accent/40 bg-bg/90 px-3.5 py-2.5 font-mono text-xs uppercase tracking-wide2 text-accent shadow-accentGlow backdrop-blur transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent hover:bg-surface lg:inline-flex ${
          open ? 'border-accent bg-surface' : ''
        }`}
      >
        <span>&gt;_</span>
        <span className="hidden sm:inline-block">{open ? 'close' : 'shell'}</span>
      </button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion ? undefined : { opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-bg/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onMouseDown={onBackdropMouseDown}
          >
            <motion.div
              initial={reducedMotion ? false : { y: 20, opacity: 0 }}
              animate={reducedMotion ? undefined : { y: 0, opacity: 1 }}
              exit={reducedMotion ? undefined : { y: 20, opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="tty-box flex h-[75vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-lg border border-border bg-bg shadow-2xl sm:h-[60vh] sm:rounded-lg"
            >
              {/* Window header */}
              <div className="tty-window-header">
                <div className="flex items-center gap-2">
                  <span className="text-textMuted">{PROMPT}</span>
                  <span className="text-textSubtle">~</span>
                  <span className="text-accent">tty1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden normal-case tracking-normal text-textSubtle sm:inline">
                    shell · help for commands
                  </span>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close terminal"
                    className="ml-3 flex h-5 w-5 items-center justify-center rounded text-textMuted transition hover:bg-border hover:text-text"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Output log */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed"
                onClick={() => inputRef.current?.focus()}
              >
                {history.map((line) => (
                  <div key={line.id} className={`${LINE_CLASS[line.kind]} whitespace-pre-wrap`}>
                    {line.text || '\u00A0'}
                  </div>
                ))}

                {/* Input row */}
                <form onSubmit={onSubmit} className="mt-1 flex items-center font-mono text-[13px]">
                  <span className="text-accent">{PROMPT}:~$&nbsp;</span>
                  <div className="tty-prompt min-w-0 flex-1">
                    <TerminalInput
                      inputRef={inputRef}
                      value={input}
                      onChange={setInput}
                      onKeyDown={onKeyDown}
                      ariaLabel="Terminal command input"
                      placeholder="type a command — try 'help'"
                      textClassName="font-mono text-[13px] leading-relaxed"
                    />
                  </div>
                </form>
              </div>

              {/* Footer hint */}
              <div className="flex items-center justify-between border-t border-border bg-surfaceRaised px-4 py-1.5 font-mono text-[10px] uppercase tracking-wide2 text-textSubtle">
                <span>↑/↓ history · Ctrl-L clear · esc close</span>
                <span>built by diepreye · 2026</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Terminal;
