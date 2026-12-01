import React from 'react';

/* ============================================================
   Panel — the terminal-window chrome every section wears.

   A section is a window: it has a title bar showing the path
   and a command, a body, and the little traffic-light dots on
   the left. This is what makes the page read as one
   continuous shell instead of a stack of marketing cards.
   ============================================================ */

type PanelProps = {
  /** Path shown in the title bar, e.g. "~/projects". */
  path: string;
  /** Command shown on the right of the title bar. */
  command?: string;
  children: React.ReactNode;
  className?: string;
  /** Optional id so the terminal can `cd` into it. */
  id?: string;
};

const Panel: React.FC<PanelProps> = ({ path, command, children, className = '', id }) => {
  return (
    <section id={id} className={`panel ${className}`}>
      <header className="panel-head">
        <div className="flex min-w-0 items-center gap-3">
          <span className="panel-dots" aria-hidden="true">
            <span className="panel-dot bg-accent/70" />
            <span className="panel-dot bg-warn/50" />
            <span className="panel-dot bg-danger/40" />
          </span>
          <span className="truncate text-accent">{path}</span>
        </div>
        {command && <span className="hidden shrink-0 text-textSubtle sm:inline">{command}</span>}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  );
};

export default Panel;
