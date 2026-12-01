import { useEffect, useState } from 'react';

/* ============================================================
   useIsCompact — a media-query hook.

   Where the mobile/tablet experience needs to be structurally
   different from desktop, not just restyled:

   - the shell offers tappable commands instead of a typing prompt
   - long content collapses behind a disclosure
   - the layout runs tighter

   The breakpoint is Tailwind's `md` (768px). Below it we are on a
   phone or a small tablet in portrait — a touch-first device where
   typing a shell command is a chore and vertical space is scarce.

   At 768px and up (landscape tablet, laptop, desktop) the full
   keyboard-driven experience applies.
   ============================================================ */

const COMPACT_QUERY = '(max-width: 767px)';

export function useIsCompact(): boolean {
  const [isCompact, setIsCompact] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(COMPACT_QUERY).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(COMPACT_QUERY);
    const onChange = () => setIsCompact(mq.matches);
    // Re-sync in case the viewport changed between render and effect.
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isCompact;
}

export default useIsCompact;
